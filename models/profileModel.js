let profiles = [
    {
        id: 1,
        name: "Serik",
        email: "serik@gmail.com",
        title: "Backend Developer",
        bio: "I am a student"
    },
    {
        id: 2,
        name: "Alik",
        email: "alik@gmail.com",
        title: "Frontend Developer",
        bio: "I love programming"
    }
];

const getAll = () => {
    return profiles;
};

const getById = (id) => {
    return profiles.find(profile => profile.id === id);
};

const create = (data) => {
    const newProfile = {
        id: Date.now(),
        name: data.name,
        email: data.email,
        title: data.title,
        bio: data.bio
    };

    profiles.push(newProfile);

    return newProfile;
};

const update = (id, data) => {
    const profile = getById(id);

    if (!profile) {
        return null;
    }

    profile.name = data.name;
    profile.email = data.email;
    profile.title = data.title;
    profile.bio = data.bio;

    return profile;
};

const remove = (id) => {
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return null;
    }

    return profiles.splice(index, 1)[0];
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
