import type { Metadata } from 'next';
import { ContactContent } from '@/components/pages/ContactContent';

export const metadata: Metadata = {
    title: 'Contact',
    description: 'Get in touch with me for collaborations, opportunities, or just to say hi.',
};

export default function ContactPage() {
    return <ContactContent />;
}
