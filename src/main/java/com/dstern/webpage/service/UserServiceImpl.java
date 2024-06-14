package com.dstern.webpage.service;

import com.dstern.webpage.model.User;
import com.dstern.webpage.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService{

    @Autowired
    private UserRepo userRepo;
    @Override
    public User saveUser(User user) {
        return userRepo.save(user);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepo.findAll();
    }
    @Override
    public void deleteUser(int id){
        userRepo.deleteById(id);
    }

    @Override
    public User getUser(@PathVariable Integer id) {
    
        return  userRepo.findById(id).orElseThrow(RuntimeException::new);
    }


}
