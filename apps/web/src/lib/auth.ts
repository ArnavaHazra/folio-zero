import { type NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { compare } from 'bcryptjs';
import { getDb } from '@/lib/db/mongodb';
import { AdminUser, COLLECTIONS } from '@/lib/db/schemas';

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                // Check if MongoDB is configured
                if (!process.env.MONGODB_URI) {
                    console.error('MongoDB URI not configured');
                    return null;
                }

                try {
                    const db = await getDb();
                    const user = await db
                        .collection<AdminUser>(COLLECTIONS.USERS)
                        .findOne({ email: credentials.email });

                    if (!user) {
                        return null;
                    }

                    const isPasswordValid = await compare(
                        credentials.password,
                        user.passwordHash
                    );

                    if (!isPasswordValid) {
                        return null;
                    }

                    // Update last seen
                    await db.collection<AdminUser>(COLLECTIONS.USERS).updateOne(
                        { _id: user._id },
                        {
                            $set: {
                                lastSeen: new Date(),
                                status: 'online',
                                updatedAt: new Date(),
                            }
                        }
                    );

                    return {
                        id: user._id?.toString() || '',
                        email: user.email,
                        name: user.displayName,
                    };
                } catch (error) {
                    console.error('Auth error:', error);
                    return null;
                }
            },
        }),
    ],
    session: {
        strategy: 'jwt',
        maxAge: 24 * 60 * 60, // 24 hours
    },
    pages: {
        signIn: '/admin/login',
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string;
            }
            return session;
        },
    },
};
