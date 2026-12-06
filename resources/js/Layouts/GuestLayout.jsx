import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { House } from 'lucide-react';

export default function GuestLayout({ children }) {
const { url } = usePage();
const inLanding = url == '/';
    return (
        <div className="flex min-h-screen flex-col items-center bg-gray-100 pt-6 sm:justify-center sm:pt-0">
            <div className={` ${!inLanding ? 'sm:max-w-md mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-md sm:rounded-lg' : '' } `}>
                {!inLanding && 
                <div className='py-8'>
                    <Link href="/" className='flex flex-col justify-center items-center'>
                        <House className="h-20 w-20 text-primary"/>
                        <p className='text-primary font-bold text-xl'>House Corp.</p>
                    </Link>
                </div>
            }
                {children}
            </div>
        </div>
    );
}
