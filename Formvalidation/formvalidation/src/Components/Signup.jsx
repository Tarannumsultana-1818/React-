import React, { useState } from 'react';

function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pswd, setPswd] = useState('');
  const [phone, setPhone] = useState('');

  // error messages
  const [nameErr, setNameErr] = useState('');
  const [emailErr, setEmailErr] = useState('');
  const [pswdErr, setPswdErr] = useState('');
  const [phoneErr, setPhoneErr] = useState('');

  function formValidation() {
    // name validation
    if (name.trim().length === 0) {
      setNameErr("Name should not be empty");
    } else {
      setNameErr("");
    }

    // email validation
    if (!email.includes("@")) {
      setEmailErr("Email should include @");
    } else {
      setEmailErr("");
    }

    // password validation
    if (pswd.length < 6) {
      setPswdErr("Password should be at least 6 characters");
    } else {
      setPswdErr("");
    }

    // phone number validation
    if (phone.length < 10) {
      setPhoneErr("Phone number should contain at least 10 digits");
    } else {
      setPhoneErr("");
    }
  }

  return (
    <div>
      <section className="vh-100">
        <div className="container-fluid h-custom mt-3">
          <div className="row d-flex justify-content-center align-items-center h-100 mt-3">

            <div className="col-md-9 col-lg-6 col-xl-5">
              <img
                src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
                className="img-fluid"
                alt="Sample"
              />
            </div>

            <div className="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
              <form>

                {/* Name */}
                <div className="form-outline mb-4">
                  <label className="form-label">User Name:</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    onChange={(e) => setName(e.target.value)}
                  />
                  <p className="text-danger">{nameErr}</p>
                </div>

                {/* Email */}
                <div className="form-outline mb-4">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <p className="text-warning">{emailErr}</p>
                </div>

                {/* Password */}
                <div className="form-outline mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    onChange={(e) => setPswd(e.target.value)}
                  />
                  <p className="text-info">{pswdErr}</p>
                </div>

                {/* Phone */}
                <div className="form-outline mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <p className="text-danger">{phoneErr}</p>
                </div>

                <div className="text-center text-lg-start mt-4 pt-2">
                  <button
                    type="button"
                    className="btn btn-primary btn-lg"
                    style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }}
                    onClick={formValidation}
                  >
                    Login
                  </button>

                  <p className="small fw-bold mt-2 pt-1 mb-0">
                    Don't have an account?
                    <a href="#!" className="link-danger"> Register</a>
                  </p>
                </div>

              </form>

              <br />
              Name: {name} <br />
              Email: {email} <br />
              Password: {pswd} <br />
              Phone: {phone} <br />

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SignUp;
