const Customer = require("../models/customerModel")

//get customer details
exports.getCustomers = async (req, res) => {

    const customers = await Customer.find()

    res.json(customers)

}

//to create customer
exports.createCustomer = async (req, res) => {

    const customer = await Customer.create(req.body)

    res.status(201).json(customer)

}
//update customer
exports.updateCustomer = async (req, res) => {
  
    const customer = await Customer.findByIdAndUpdate(
        req.params.id,
        req.body,
        { returnDocument: "after" }
    )
    
    res.json(customer)

}

exports.deleteCustomer = async (req, res) => {

    await Customer.findByIdAndDelete(req.params.id)

    res.json({ message: "Customer deleted" })

}