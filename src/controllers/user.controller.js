import * as UserService from "../services/user.services.js";

export const getUsers = (req, res) => {
    const users = UserService.getAll();
    res.json(users);
};

export const createUser = (req, res) => {
    const user = UserService.create(req.body);
    res.json(user);
};

export const updateUser = (req, res) => {
    const user = UserService.update(req.params.id, req.body);
    res.json(user);
};

export const deleteUser = (req, res) => {
    UserService.remove(req.params.id);
    res.status(204).send();
};
// these files defines users controller and the controllers job is to
//  handle the request and response and forward the actual business logic
//  ot the service layer.