import React, { useState } from 'react';
function GenForm(){
  /*
    // older way of implementation . it is not inefficient if the fields are more.
    const [name, setName] = useState('');
   const [rollnumber, setRollNumber] = useState('');
   const [dept, setDept] = useState('');
   const [course, setCourse] = useState('');

   const handleNameChange = (e) => {
     setName(e.target.value);
   };

   const handleRollNumberChange = (e) => {
     setRollNumber(e.target.value);
   };
   const handleDeptChange = (e) => {
     setDept(e.target.value);
   };
   const handleCourseChange = (e) => {
     setCourse(e.target.value);
   };
   */

   const [formData, setFormData] = useState({
    name:'',
    rollnumber:'',
    dept:'',
    course:'',
   })

   const handleChange = (e)=>{
    const {name, value}=e.target;

    setFormData(prev=>({
        ...prev,
        [name]:value
    }));

   }


 const handleSubmit=(e)=>{
    e.preventDefault(); // Prevent page reload
    console.log('Submitted');
    console.log('Form Data:', formData);
 }
    

    return(
        <>
        <div className='container  mt-2 bg-primary p-2'>
            <h1 className='text-center'>Student Details</h1>
            <form className='' onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor='name' className='col-form-label '>Name : </label>
                    <input type='text' name='name' id="name" className='form-control' placeholder='Enter the Student Name' value={formData.name} onChange={handleChange}></input>
                </div>
                <div className='form-group mt-2'>
                    <label htmlFor='rollnumber'>RollNumber : </label>
                    <input type='text' name='rollnumber' id="rollnumber" className='form-control' placeholder='Enter Student Rollnumber' value={formData.rollnumber} onChange={handleChange}></input>
                </div>
                <div className='form-group mt-2'>
                    <label htmlFor='dept'>Department : </label>
                    <input type='text' name='dept' id="dept" className='form-control' placeholder='Enter Department' value={formData.dept} onChange={handleChange}></input>
                </div>
                <div className='form-group mt-2'>
                    <label htmlFor='course'>Course : </label>
                    <input type='text' name='course' id="course" className='form-control' placeholder='Enter the course' value={formData.course} onChange={handleChange}></input>
                </div>
                <button type="submit" className='btn btn-secondary w-100 mt-2'>Submit</button>
               
            </form>
        </div>
        </>
    )
}

export default GenForm;