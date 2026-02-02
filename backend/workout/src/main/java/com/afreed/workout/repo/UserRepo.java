package com.afreed.workout.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.afreed.workout.model.User;
import java.util.Optional;


@Repository
public interface UserRepo extends JpaRepository<User,Long>{
    Optional<User> findByUserName(String userName);
}
