import { Button } from '@/Components/ui/button';
import { Head, Link } from '@inertiajs/react';
import { House } from 'lucide-react';
import { useEffect, useState } from 'react';


export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const handleImageError = () => {
        document
            .getElementById('screenshot-container')
            ?.classList.add('!hidden');
        document.getElementById('docs-card')?.classList.add('!row-span-1');
        document
            .getElementById('docs-card-content')
            ?.classList.add('!flex-row');
        document.getElementById('background')?.classList.add('!hidden');
    };

    const toManageText = [
        'properties',
        'tenants',
        'payments',
        'bills'
    ];

    const [index, setIndex]  = useState(0);


    useEffect(() =>{
        const interval = setInterval(() =>{
            setIndex((prev) =>(prev + 1) % toManageText.length)
        }, 2000);

        return () => clearInterval(interval);
    })

    return (
        <div className="w-full h-full md:h-screen bg-[url('https://images.pexels.com/photos/38843330/pexels-photo-38843330.jpeg')] bg-fixed bg-cover bg-center">
            <Head title="Welcome" />
            <div className='w-full'>
                <nav>
                    <ul className='py-2 px-4 flex justify-between items-center'>
                        <li className='py-2 px-4 flex text-primary items-center font-bold'>
                            <House className='size-10 mr-2' /> House Corp.
                        </li>
                        <li>
                            <Link href={route('login')}>
                                <Button variation="outline">Login</Button>
                            </Link>
                        </li>
                    </ul>
                </nav>
                
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 px-12 md:px-44 m-auto py-10'>
                <div className='text-primary text-[60px] md:text-[120px] leading-none text-shadow-md py-2'>
                    <p className=''>Manage your </p>
                    <p className='font-bold'>{toManageText[index]}</p>
                    <p className='underline'>effortless.</p>
                </div>
                <div className='text-primary py-8 px-8 md:px-4 flex flex-col bg-background/80'>
                    <div className='space-y-5'>
                        <h1 className='text-[40px] md:text-[55px] font-bold leading-none'>
                            Effortless Boarding House & Rental Management 
                        </h1>
                        <p className='text-2xl'>
                            Automate room inventory, utility billing, and rent collection for landlords—while giving tenants a transparent hub for bookings, bills, and payments. 
                        </p>
                    </div>
                    <div className='w-full flex flex-grow items-end mt-5 md:mt-0'>
                        <Link className='mr-10' href={route('login')}>
                            <Button variation="outline" size="lg" className="text-2xl">Login</Button>
                        </Link>
                    </div>
                </div>
            </div>
            {/* <Head title="Welcome" />
            <div className="w-full max-h-screen bg-[url('https://images.pexels.com/photos/38843330/pexels-photo-38843330.jpeg')] bg-fixed">
            </div> */}
        </div>
    );
}
