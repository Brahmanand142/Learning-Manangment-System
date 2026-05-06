import React, {useState, useEffect} from 'react'
import { API_URL, token } from './Config'

const FeaturedCategory = () => {
    const [categories, setCategories] = useState([]);
    const fetchCategories = async () => {
        await fetch(`${API_URL}/fetch-categories`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => response.json())
        .then(res => {
            setCategories(res.data);
        });
    }

    useEffect(() => {
        fetchCategories();
    }, []);

  return (
    <div>
            <section className='section-2'>
        <div className="container">
            <div className='section-title py-3  mt-4'>
                <h2 className='h3'>Explore Categories</h2>
                <p>Discover categories designed to help you excel in your professional and personal growth.</p>
            </div>
            <div className='row gy-3'>
                {
                    categories && categories.map((category, index) => (
                        <div className='col-6 col-md-6 col-lg-3' key={index}>
                            <div className='card shadow border-0'>
                                <div className='card-body'>
                                    <a href="">{category.name}</a>
                                </div>
                            </div>
                        </div>
                    ))

                }
            </div>      
        </div>
    </section>

    </div>
  )
}

export default FeaturedCategory