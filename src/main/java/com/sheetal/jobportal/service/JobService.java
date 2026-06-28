package com.sheetal.jobportal.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.sheetal.jobportal.entity.Job;
import com.sheetal.jobportal.repository.JobRepository;

@Service
public class JobService {

    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public Job saveJob(Job job) {
        return jobRepository.save(job);
    }

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }
}