import React, { useState } from "react";

//Arrow function functionName= () => {  }
//same as function functionName(){}

const AddUser = ({setUserDetails}) => {
    console.log("setUserDetails prop:",setUserDetails);
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');

    const submitHandler = (e) => {
        e.preventDefault();

        alert(`
            The form was submitted using Name: ${name} Age: ${age} and Gender: ${gender}`
        );
        setUserDetails((prevUser) => [
            ...prevUser,
            { id: Date.now(), username: name, age: age, gender: gender }
        ]);
        setName('')
        setGender('')
        setAge('')
    };
    return (
        <div className="user-box">
            <form className="FORM" id="UserCard" onSubmit={submitHandler}>
                <div className="mb-3">
                    <label htmlFor="username" className="form-username">
                        Username
                    </label>
                    <input type="text" className="form-control" id="username"
                        onChange={(e) => setName(e.target.value)} value={name} />
                </div>

                <div className="mb-3">
                    <label htmlFor="age" className="form-label">
                        Age(Year)
                    </label>
                    <input
                        type="number"
                        className="form-control"
                        id="age"
                        onChange={(e) => setAge(e.target.value)}
                        value={age}
                    />
                </div>

                <div className="form-check mb-2">
                    <input
                        className="form-check-input"
                        type="radio"
                        id="male-radio"
                        name="male-radio"
                        value="male"
                        checked={gender === 'male'}
                        onChange={(e) => setGender(e.target.value)}
                    />
                    <label className="form-check-label" htmlFor="male-radio">
                        Male
                    </label>
                </div>

                <div className="form-check mb-2">
                    <input
                        className="form-check-input"
                        type="radio"
                        name="female-radio"
                        id="female-radio"
                        value="female"
                        checked={gender === 'female'}
                        onChange={(e) => setGender(e.target.value)}
                    />
                    <label className="form-check-label" htmlFor="female-radio">
                        Female
                    </label>
                </div>

                <div className="d-grid gap-2">
                    <button type="submit" className="btn">
                        Submit
                    </button>
                </div>
            </form>
        </div>

    )
};

export default AddUser