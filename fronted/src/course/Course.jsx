import React, { useEffect, useState } from 'react';
import Card from '../component/Card';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Course() {
  const [k, setk] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4001/data");
        console.log(res.data);
        setk(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    getBook();
  }, []);

  return (
    <>
      <div>Course Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos sint quaerat fugit dolor! Rem, modi. Nulla eligendi ipsa delectus magnam sint illo mollitia optio veniam error, quisquam, expedita cupiditate vel.</div>
      <Link to={'/'}>
        <button> back</button>
      </Link>
      <div className='grid grid-cols-2 m-5 md:grid-cols-4'>
        {k.map((item) => (
          <Card item={item} key={item.id} />
        ))}
      </div>
    </>
  );
}

export default Course;