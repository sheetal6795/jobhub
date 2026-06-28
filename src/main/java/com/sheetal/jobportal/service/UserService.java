package com.sheetal.jobportal.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.sheetal.jobportal.dto.UserDTO;
import com.sheetal.jobportal.entity.User;
import com.sheetal.jobportal.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // CREATE
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    // GET ALL
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // FIND USER ENTITY BY ID
    private User findUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    // GET USER DTO BY ID
    public UserDTO getUserById(Long id) {
        User user = findUserById(id);
        return convertToDTO(user);
    }

    // UPDATE
    public User updateUser(Long id, User updatedUser) {

        User user = findUserById(id);

        user.setName(updatedUser.getName());
        user.setEmail(updatedUser.getEmail());
        user.setPassword(updatedUser.getPassword());
        user.setRole(updatedUser.getRole());

        return userRepository.save(user);
    }

    // DELETE
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    // ENTITY -> DTO
    private UserDTO convertToDTO(User user) {
        return new UserDTO(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole()
        );
    }
}