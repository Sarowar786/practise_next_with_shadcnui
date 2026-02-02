import Link from 'next/link';
import React from 'react'

export default function Navber() {
    const navigation = [
        { title: "Home", href: "/" },
        { title: "About", href: "/about" },
        { title: "Products", href: "/products" },
        { title: "Offers", href: "/offers" },
        { title: "Blog", href: "/blog" },
        { title: "Contact", href: "/contact" },
    ];
    return (
        <div className='w-full h-16 bg-zinc-300 '>
            <div className='max-w-7xl h-full mx-auto flex items-center justify-between px-4 text-black'>
                <div>
                    <Link href={'/'} className='text-xl font-bold'>MyShop</Link>
                </div>
                <div className='flex items-center justify-center gap-3'>
                    {navigation.map((item, index)=>(
                        <Link key={index} href={item.href}>
                            {item.title}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}
