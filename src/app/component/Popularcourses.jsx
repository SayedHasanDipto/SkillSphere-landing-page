import React from 'react';

const Popularcourses = () => {
    return (
        <div className='container mt-18 min-h-dvh mx-auto bg-base-200'>
            <div className='mb-10'>
                <h1 className='font-semibold text-blue-400 mb-4'>TOP RATED</h1>
                <h1 className='font-bold text-5xl mb-2'>Popular Courses</h1>
                <p className='text-gray-500'>Discover our most popular courses and advance your skills.</p>
            </div>
            <div>
                <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    <div className='bg-white rounded-lg shadow-md p-6'>
                        <h2 className='font-semibold text-lg mb-2'>Full-Stack Web Development</h2>
                    </div>
                    <div className='bg-white rounded-lg shadow-md p-6'>
                        <h2 className='font-semibold text-lg mb-2'>Full-Stack Web Development</h2>
                    </div>
                    <div className='bg-white rounded-lg shadow-md p-6'>
                        <h2 className='font-semibold text-lg mb-2'>Full-Stack Web Development</h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Popularcourses;