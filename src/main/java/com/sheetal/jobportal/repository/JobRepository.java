package com.sheetal.jobportal.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sheetal.jobportal.entity.Job;

public interface JobRepository extends JpaRepository<Job, Long> {

}