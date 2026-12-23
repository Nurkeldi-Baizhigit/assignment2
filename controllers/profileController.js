const Profile = require('../models/profileModel');

const getProfiles = (req, res) => {
    const profiles = Profile.getAll();

    res.status(200).json(profiles);
};

const getProfileById = (req, res) => {
    const id = Number(req.params.id);

    const profile = Profile.getById(id);

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(200).json(profile);
};

const createProfile = (req, res) => {
    const data = req.body;

    const newProfile = Profile.create(data);

    res.status(201).json(newProfile);
};

const updateProfile = (req, res) => {
    const id = Number(req.params.id);

    const data = req.body;

    const updatedProfile = Profile.update(id, data);

    if (!updatedProfile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(200).json(updatedProfile);
};

const deleteProfile = (req, res) => {
    const id = Number(req.params.id);

    const deletedProfile = Profile.remove(id);

    if (!deletedProfile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(200).json({
        message: "Profile deleted successfully"
    });
};

module.exports = {
    getProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
