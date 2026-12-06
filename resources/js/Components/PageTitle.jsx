import { Head, usePage } from '@inertiajs/react';

interface Props {
    title?: string;
}

export default function PageTitle({ title }: Props) {
    const { appSettings } = usePage().props as any;

    const siteName = appSettings?.siteName || 'My Boarding House';

    return (
        <Head title={title
            ? `${title} | ${siteName}`
            : siteName
        } />
    );
}