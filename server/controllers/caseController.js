const Case = require("../models/caseModel")

exports.getCases = async(req,res)=>{

    const cases = await Case.find().populate("customer_id")

    res.json(cases)

}

exports.createCase = async(req,res)=>{

    const newCase = await Case.create(req.body)

    res.status(201).json(newCase)

}

exports.updateCase = async(req,res)=>{

    const updatedCase = await Case.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )

    res.json(updatedCase)

}