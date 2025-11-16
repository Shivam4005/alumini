package com.sih2025.alumini.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "alumni")
public class Alumni {

    @Id
    private Long id;

    @OneToOne
    @MapsId
    @JoinColumn(name = "id")
    private User user;

    private String jobTitle;
    private String companyName;
    private Integer experience;

    public Alumni() {}

    public Alumni(User user, String jobTitle, String companyName, Integer experience) {
        this.user = user;
        this.jobTitle = jobTitle;
        this.companyName = companyName;
        this.experience = experience;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public Integer getExperience() {
        return experience;
    }

    public void setExperience(Integer experience) {
        this.experience = experience;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        sb.append("Alumni{");
        sb.append("id=").append(id);
        sb.append(", user=").append(user);
        sb.append(", jobTitle=").append(jobTitle);
        sb.append(", companyName=").append(companyName);
        sb.append(", experience=").append(experience);
        sb.append('}');
        return sb.toString();
    }
    
    
}
