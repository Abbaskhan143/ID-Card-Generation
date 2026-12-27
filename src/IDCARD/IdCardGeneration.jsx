import React from 'react';
function IdCardGeneration({ Sdetails }) {
    const student = Sdetails[0] || {};
    const {
        name = 'Testing',
        rollnumber = '123456789',
        department = 'Computer Science Engineering',
        course = 'B-Tech',
        address = '1-00, Main Road, Pungunur Bypass , Madanapalle - 517325',
        collegeName = 'Aditya College of Engineering Madanapalle',
        CollegeType = '(An Autonomous Institution)',
        studentPhoto = './src/images/Student_photo.jpg'
    } = student;
    const tableRowTRClass ='text-start fw-bold border-0 py-0';
    const tablerowTDClass = 'text-start border-0 py-0';
    
    return (
        <>
            <div className='container text-center d-flex justify-content-center  mt-5'>
                <div className='card ' style={{ width: '25rem', height: 'auto' }}>
                    <div className='card-header d-flex align-items-center bg-primary text-white'>
                        <div className='m-2 mb-4"'>
                            <img src='./src\images\acem-madanapalle-logo.png' alt='logo' height='80' width='auto' class="rounded-circle"/>
                        </div>
                        {/* College Header */}
                        <div>
                            <h5 className='text-center p-1'>{collegeName}</h5>
                            <p className='text-center'>{CollegeType}</p>
                        </div>
                    

                    </div>

                    {/* Student Details */}
                
                    <div className='Card-body d-flex align-items-center mt-2'>
                        <div className='row m-0 flex-grow-1'>
                            <table className='table no-border m-2 '>
                                <tbody>
                                    <tr>
                                        <td className={tableRowTRClass} >Name</td>
                                        <td className={tablerowTDClass}>{name}</td>
                                    </tr>
                                    <tr>
                                        <td className={tableRowTRClass} >Roll No</td>
                                        <td className={tablerowTDClass} >{rollnumber}</td>
                                    </tr>
                                    <tr>
                                        <td className={tableRowTRClass} >Department</td>
                                        <td className={tablerowTDClass} >{department}</td>
                                    </tr>
                                    <tr>
                                        <td className={tableRowTRClass} >Course</td>
                                        <td className={tablerowTDClass}>{course}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className='flex-shrink-0 ms-3 m-2'>
                            <img src={studentPhoto} alt='Student Photo' style={{ height: '150px', width: '150px', objectFit: 'cover' }} className="rounded-circle"/> 
                        </div>
                    </div>

                    {/* College Address  */}
                    <div className='card-footer mt-2'>
                        <span className='fw-bold'>Address : </span>
                        <span>{address}</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default IdCardGeneration;