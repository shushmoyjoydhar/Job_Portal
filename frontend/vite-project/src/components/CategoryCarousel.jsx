import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Button } from './ui/button';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router';

const category = [
    "Frontend Developer",
    "Backend Developer",
    "Data Science",
    "Graphic Designer",
    "FullStack Developer"
]

const CategoryCarousel = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const submitHandler = (query) => {
        dispatch(setSearchedQuery(query))
        console.log(query)
        navigate("/browse")
    }

    return (
        <div>
            <Carousel opts={{loop: true}} className="w-[170px] min-[380px]:w-[250px] min-[570px]:w-[400px] min-[700px]:w-full max-w-xl mx-auto my-20  ">
                <CarouselPrevious className="cursor-pointer" />
                <CarouselContent>
                    {
                        category.map((cat, index) => (
                            <CarouselItem key={index} className="flex items-center justify-center basis-full min-[500px]:basis-1/2 min-[700px]:basis-1/3">
                                <Button onClick={(e) => { submitHandler(cat) }} variant="outline" className=" rounded-full cursor-pointer ">{cat}</Button>
                            </CarouselItem>
                        ))
                    }
                </CarouselContent>
                <CarouselNext className="cursor-pointer" />
            </Carousel>
        </div>
    )
}

export default CategoryCarousel