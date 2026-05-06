 import React, { useState, useEffect } from 'react'
import Course from '../common/Course'
import { Link } from 'react-router-dom'
import Layout from '../common/Layout'
import toast from 'react-hot-toast'
import { API_URL } from '../common/Config';
import { useSearchParams } from 'react-router-dom';
import Loading from '../common/Loading'
import NotFound from '../common/NotFound'
 

const AllCourses = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [keyword, setKeyword] = useState([]);
    const [sort, setSort] = useState('desc');
    const [categories, setCategories] = useState([]);
    const [levels, setLevels] = useState([]);
    const [languages, setLanguages] = useState([]); 
    const [courses, setCourses] = useState([]); 
    const [loading, setLoading] = useState(false);
    const [categoryChecked, setCategoryChecked] = useState(() => {
        const category = searchParams.get('category');
        return category ? category.split(',') : []; 
    });
    const [levelChecked, setLevelChecked] = useState(() => {
        const level = searchParams.get('level');
        return level ? level.split(',') : []; 
    });
    const [languageChecked, setLanguageChecked] = useState(() => {
        const language = searchParams.get('language');
        return language ? language.split(',') : []; 
    });

    const handleCategory= (e) => {
        const {checked, value} = e.target;
        if(checked) {
            setCategoryChecked([...categoryChecked, value]);
        } else {
            setCategoryChecked(categoryChecked.filter(id => id !== value));
        }
    }
    const handleLevel= (e) => {
        const {checked, value} = e.target;
        if(checked) {
            setLevelChecked([...levelChecked, value]);
        } else {
            setLevelChecked(levelChecked.filter(id => id !== value));
        }
    }
    const handleLanguage= (e) => {
        const {checked, value} = e.target;
        if(checked) {
            setLanguageChecked([...languageChecked, value]);
        } else {
            setLanguageChecked(languageChecked.filter(id => id !== value));
        }
    }
    const fetchCourses = async () => {
        setLoading(true);
        let search = [];
            if (sort) {
        search.push(['sort', sort]);
        }


        let params = "";
        if(categoryChecked.length > 0) {
            search.push([`category`, categoryChecked]);
        }
        if(search.length > 0) {
            params = new URLSearchParams(search);
            setSearchParams(params);
        }
        //For level checkd
        if(levelChecked.length > 0) {
            search.push([`level`, levelChecked]);
        }
        if(search.length > 0) {
            params = new URLSearchParams(search);
            setSearchParams(params);
        }
        //For language checkd
        if(languageChecked.length > 0) {
            search.push([`language`, languageChecked]);
        }
        if(search.length > 0) {
            params = new URLSearchParams(search);
            setSearchParams(params);
        }
        // For keyword search
        if(keyword.length > 0) {
            search.push([`keyword`, keyword]);
        }
        if(search.length > 0) {
            params = new URLSearchParams(search);
            setSearchParams(params);
        }else{
            setSearchParams("");
        }
        // For sorting
           if (sort) {
        search.push(['sort', sort]);
    }

        
    await fetch(`${API_URL}/fetch-courses?${params}`, {
            method : 'GET',
            headers : {
                'Content-Type' : 'application/json',
                'Accept' : 'application/json'
            }
        }).then(res => res.json())
        .then(result => {
            if(result.status == 200) {
                setLoading(false);
                //  console.log(result);
                setCourses(result.data);

            }
            else {
                toast.error("Failed to fetch courses");
            }
        });
    };
    const fetchCategories = async () => {
        await fetch(`${API_URL}/fetch-categories`, {
            method : 'GET',
            headers : {
                'Content-Type' : 'application/json',
                'Accept' : 'application/json'
            }
        }).then(res => res.json())
        .then(result => {
            if(result.status == 200) {
                //  console.log(result);
                setCategories(result.data);
            }
            else {
                toast.error("Failed to fetch categories");
            }
        });
    };
    const fetchLanguages = async () => {
        await fetch(`${API_URL}/fetch-languages`, {
            method : 'GET',
            headers : {
                'Content-Type' : 'application/json',
                'Accept' : 'application/json'
            }
        }).then(res => res.json())
        .then(result => {
            if(result.status == 200) {
                //  console.log(result);
                setLanguages(result.data);
            }
            else {
                toast.error("Failed to fetch languages");
            }
        });
    };
    const fetchLevels = async () => {
        await fetch(`${API_URL}/fetch-levels`, {
            method : 'GET',
            headers : {
                'Content-Type' : 'application/json',
                'Accept' : 'application/json'
            }
        }).then(res => res.json())
        .then(result => {
            if(result.status == 200) {
                //  console.log(result);
                setLevels(result.data);
            }
            else {
                toast.error("Failed to fetch levels");
            }
        });
    };
    const clearFilter = () => {
        setCategoryChecked([]);
        setLevelChecked([]);
        setLanguageChecked([]);
        setKeyword("");
        
        document.querySelectorAll('.form-check-input').forEach(el => el.checked = false);
    }

    useEffect(() => {
        fetchCourses();
        fetchCategories();
        fetchLanguages();
        fetchLevels();
        //  console.log(categoryChecked);
    }, [categoryChecked, levelChecked, languageChecked, keyword, sort]);

  return (
    <Layout>
    <div>
        <div className='container pb-5 pt-3'>
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">Courses</li>
                    </ol>
                </nav>
                <div className='row'>
                    <div className='col-lg-3'>
                        <div className='sidebar mb-5 card border-0'>
                            <div className='card-body shadow'>
                                <div className='mb-3 input-group'>
                                 <input 
                                 value={keyword}
                                 onChange={(e) => setKeyword(e.target.value)}
                                 type="text" 
                                 className='form-control'
                                  placeholder='Search by keyword'/>
                                     <button className='btn btn-primary btn-sm'>
                                        Search
                                    </button>
                                </div>
                                 <div className='pt-3'>
                                    <h3 className='h5 mb-2'>Category</h3>
                                    <ul>
                                    { 
                                    categories && categories.map(category => {
                                        return (
                                         <li key={category.id}>
                                            <div className="form-check">
                                                <input
                                                defaultChecked = {searchParams.get('category') ? searchParams.get('category').includes(category.id): false}
                                                className="form-check-input" 
                                                onClick={(e) => handleCategory(e)}
                                                type="checkbox"
                                                 value={category.id}
                                                 id={`category-${category.id}`}/>
                                                <label className="form-check-label"
                                                 htmlFor={`category-${category.id}`}>
                                                {category.name}
                                                </label>
                                            </div>
                                        </li>  
                                        )
                                    })
                                     }
                                    </ul>
                                </div>
                               
                                <div className='mb-3'>
                                    <h3 className='h5  mb-2'>Level</h3>
                                    <ul>
                                  { 
                                    levels && levels.map(level => {
                                        return (
                                         <li key={level.id}>
                                            <div className="form-check">
                                                <input 
                                                defaultChecked = {searchParams.get('level') ? searchParams.get('level').includes(level.id): false}
                                                onClick={(e) => handleLevel(e)}
                                                className="form-check-input" type="checkbox"
                                                 value={level.id}
                                                 id={`level-${level.id}`}/>
                                                <label className="form-check-label"
                                                 htmlFor={`level-${level.id}`}>
                                                {level.name}
                                                </label>
                                            </div>
                                        </li>  
                                        )
                                    })
                                     }                                      
                                    </ul>
                                </div>
                                <div className='mb-3'>
                                    <h3 className='h5 mb-2'>Language</h3>
                                    <ul>
                             { 
                                    languages && languages.map(language => {
                                        return (
                                         <li key={language.id}>
                                            <div className="form-check">
                                                <input 
                                                       defaultChecked = {searchParams.get('language') ? searchParams.get('language').includes(language.id): false}
                                                       onClick={(e) => handleLanguage(e)}
                                                className="form-check-input" type="checkbox"
                                                 value={language.id}
                                                 id={`language-${language.id}`}/>
                                                <label className="form-check-label"
                                                 htmlFor={`language-${language.id}`}>
                                                {language.name}
                                                </label>
                                            </div>
                                        </li>  
                                        )
                                    })
                                     }                                    
                                    </ul>
                                </div>
                                <Link onClick={() => clearFilter()} className='clear-filter'>Clear All Filters</Link>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-9'>
                        <section className='section-3'>
                            <div className='d-flex justify-content-between mb-3 align-items-center'>
                                <div  className='h5 mb-0'>
                                    {/* 10 courses found */}
                                </div>    
                                <div>
                                    <select 
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                    name="" id="" className='form-select'>
                                        <option value="desc">Newset First</option>
                                        <option value="asc">Oldest First</option>
                                    </select>
                                </div>
                            </div> 
                            <div className="row gy-4">  
                                {
                                    loading == true && <Loading />
                                }
                                {
                                    loading == false && courses.length == 0 && <NotFound />
                                }
                                {
                                    loading == false  && courses && courses.map(course => {
                                        return (
                                            <Course key={course.id} course={course} 
                                            customClasses="col-lg-4"/>
                                        )
                                    })
                                     }      
                            </div>
                        </section>
                    </div>
                </div>
           </div>
    </div>
    </Layout>
  )
}

export default AllCourses