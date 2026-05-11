import Image from 'next/image';
import React from 'react';

const ProjectCard = ({ course }) => {
    return (
        <div className="card w-96 shadow-sm">
            <figure className="px-10 pt-10">
                <Image
                    src={course.thumbnail_url}
                    alt={course.title}
                    width={300}
                    height={200}
                    unoptimized
                    className="rounded-xl"
                />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{course.title}</h2>
                <p>{course.description}</p>
                <div className="card-actions">
                    <button className="btn btn-primary">{course.cta_button}</button>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;