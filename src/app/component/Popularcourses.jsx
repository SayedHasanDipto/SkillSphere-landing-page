import ProjectCard from './ProjectCard';

const Popularcourses = async () => {

    const jsonData = await fetch('https://skill-sphere-landing-page-nine.vercel.app/data.json')
    const data = await jsonData.json()
    // console.log(data);




    return (
        <div className='container mt-18 min-h-dvh mx-auto'>
            <div className='mb-10'>
                <h1 className='font-semibold text-blue-400 mb-4'>TOP RATED</h1>
                <h1 className='font-bold text-5xl mb-2'>Popular Courses</h1>
                <p className='text-gray-500'>Discover our most popular courses and advance your skills.</p>
            </div>
            <div>
                <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {
                        data.courses.slice(0, 3).map((course) => (
                            <ProjectCard key={course.id} course={course}></ProjectCard>
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default Popularcourses;