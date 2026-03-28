// crudController.js
const crudModel = require("../models/crudModel");

exports.create = async (req, res) => {
    const { name, age, email } = req.body;

    if (!name || !age || !email) {
        return res.status(400).json({ message: 'All fields are required!' })
    }

    const newData = await crudModel.create({
        name, age, email
    });
    res.status(201).json({ message: 'User created successfully' })
};


exports.fetch = async (req, res) => {
    const data = await crudModel.find();
    if (data.length === 0) {
        return res.status(400).json({ message: 'No Datas in your DB!' })
    }

    res.status(200).json({ message: 'Data Fetched Successfully', data })
}

exports.update = async (req, res) => {
    const id = req.params.id;
    if (!id)
        return res.status(400).json({ message: 'Invalid Id!' })

    const existingUser = await crudModel.findById({ _id: id })
    if (!existingUser)
        return res.status(400).json({ message: 'user Not found!' })

    const updateUser = await crudModel.findByIdAndUpdate(id, req.body, { new: true });
    res.status(201).json({ message: 'User updated Successfully!', updateUser })
}



exports.deleteUser = async (req, res) => {
    const id = req.params.id;
    if (!id)
        return res.status(400).json({ message: 'Invalid Id!' })

    const existingUser = await crudModel.findById({ _id: id })
    if (!existingUser)
        return res.status(400).json({ message: 'user Not found!' })

    await crudModel.findByIdAndDelete(id);
    res.status(200).json({ message: 'User Deleted Successfully!' })
}