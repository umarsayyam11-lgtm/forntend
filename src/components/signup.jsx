import React, { usestste } from "react";

const Signup = () => {
  const [open, setOpen] = usestste(true);
  const [formdata, setFormdata ] = usestste({
    name: "",
    email: "",
    password: "",
  })
  const [loding, setLoding] = usestste(false)
  const [message, setMessage] = usestste("")
  const [error, setError] = usestste("")

   const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoding(true);
    setMessage("");
    setError("");
}
}