import React, { useState } from 'react'

function Formobj() {

    const [form,setform] = useState({
        name:"",
        surname:"",
        email:"",
        phone:"",
        password:""
    })

    console.log(form)

    const getchage=(e)=>{
        setform({
            ...form,
            [e.target.name]:e.target.value
        })
    }

  return (
    <div>
        <div className="container">
                <h1>Form data</h1>
                <div className="row">
                    <div className="col-md-6 mx-auto">
                        {/* <form>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Enter your Name</label>
                                <input type="text" value={form.name} onChange={(e)=>setform({...form,name:e.target.value})} className="form-control" id="name"  />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="sname" className="form-label">Enter your surName</label>
                                <input type="text" value={form.surname} onChange={(e)=>setform({...form,surname:e.target.value})} className="form-control" id="sname"  />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                                <input type="email" value={form.email} onChange={(e)=>setform({...form,email:e.target.value})} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="phone" className="form-label">Enter your phone</label>
                                <input type="tel" value={form.phone} onChange={(e)=>setform({...form,phone:e.target.value})} className="form-control" id="phone"  />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                                <input type="password" value={form.password} onChange={(e)=>setform({...form,password:e.target.value})} className="form-control" id="exampleInputPassword1" />
                            </div>
                           
                            <button type="submit" className="btn btn-primary">Submit</button>
                        </form> */}
                         <form>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Enter your Name</label>
                                <input type="text" value={form.name} name='name' onChange={getchage} className="form-control" id="name"  />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="sname" className="form-label">Enter your surName</label>
                                <input type="text" value={form.surname} name='surname' onChange={getchage} className="form-control" id="sname"  />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                                <input type="email" value={form.email} name='email' onChange={getchage} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="phone" className="form-label">Enter your phone</label>
                                <input type="tel" value={form.phone} name='phone' onChange={getchage} className="form-control" id="phone"  />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                                <input type="password" value={form.password} name='password' onChange={getchage} className="form-control" id="exampleInputPassword1" />
                            </div>
                           
                            <button type="submit" className="btn btn-primary">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default Formobj