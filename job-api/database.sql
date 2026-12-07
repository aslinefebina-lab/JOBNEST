CREATE DATABASE IF NOT EXISTS job_portal_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE job_portal_db;
SET FOREIGN_KEY_CHECKS=0;
DROP TABLE IF EXISTS applications; DROP TABLE IF EXISTS jobs; DROP TABLE IF EXISTS candidates; DROP TABLE IF EXISTS companies; DROP TABLE IF EXISTS categories; DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS=1;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120) NOT NULL,email VARCHAR(190) UNIQUE NOT NULL,password VARCHAR(255) NOT NULL,role ENUM('candidate','company','admin') NOT NULL,status ENUM('active','pending','blocked') DEFAULT 'active',token VARCHAR(128) NULL,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE companies(id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NOT NULL,company_name VARCHAR(160) NOT NULL,website VARCHAR(255),location VARCHAR(160),logo VARCHAR(255),about TEXT,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE candidates(id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NOT NULL,phone VARCHAR(30),skills TEXT,experience_years INT DEFAULT 0,resume VARCHAR(255),FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE categories(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(80) UNIQUE NOT NULL);
CREATE TABLE jobs(id INT AUTO_INCREMENT PRIMARY KEY,company_id INT NOT NULL,category_id INT NOT NULL,title VARCHAR(180) NOT NULL,description TEXT,location VARCHAR(160),job_type ENUM('Full-time','Part-time','Internship','Remote') DEFAULT 'Full-time',salary_min INT DEFAULT 0,salary_max INT DEFAULT 0,last_date DATE NOT NULL,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(company_id) REFERENCES companies(id) ON DELETE CASCADE,FOREIGN KEY(category_id) REFERENCES categories(id));
CREATE TABLE applications(id INT AUTO_INCREMENT PRIMARY KEY,job_id INT NOT NULL,candidate_id INT NOT NULL,cover_note TEXT,status ENUM('Applied','Shortlisted','Rejected','Hired') DEFAULT 'Applied',applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,UNIQUE KEY unique_application(job_id,candidate_id),FOREIGN KEY(job_id) REFERENCES jobs(id) ON DELETE CASCADE,FOREIGN KEY(candidate_id) REFERENCES candidates(id) ON DELETE CASCADE);
INSERT INTO categories(name) VALUES('IT'),('Design'),('Marketing'),('Sales'),('HR');
-- Demo accounts: password for all three is password
INSERT INTO users(name,email,password,role,status) VALUES
('Portal Admin','admin@jobnest.test','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.','admin','active'),
('Nova Tech','company@jobnest.test','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.','company','active'),
('Pending Studio','pending@jobnest.test','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.','company','pending'),
('Candidate Demo','candidate@jobnest.test','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.','candidate','active');
INSERT INTO companies(user_id,company_name,website,location,about) VALUES(2,'Nova Tech','https://example.com','Coimbatore','Technology and product company'),(3,'Pending Studio','','Chennai','Creative studio awaiting approval');
INSERT INTO candidates(user_id) VALUES(4);
INSERT INTO jobs(company_id,category_id,title,description,location,job_type,salary_min,salary_max,last_date) VALUES
(1,1,'Junior React Developer','Build responsive interfaces with React and modern JavaScript.','Coimbatore','Full-time',300000,500000,'2027-01-30'),
(1,1,'Python Developer Intern','Work with Python APIs and automation scripts.','Remote','Internship',80000,120000,'2027-01-25'),
(1,2,'UI UX Designer','Create accessible product experiences and prototypes.','Bengaluru','Full-time',350000,600000,'2027-02-10'),
(1,3,'Digital Marketing Associate','Plan campaigns and analyze performance.','Chennai','Full-time',250000,400000,'2027-02-05'),
(1,4,'Business Development Executive','Build customer relationships and sales pipelines.','Coimbatore','Full-time',220000,360000,'2027-02-12'),
(1,5,'HR Recruiter','Coordinate interviews and hiring operations.','Chennai','Full-time',240000,380000,'2027-02-15'),
(1,1,'Java Backend Intern','Develop REST APIs and write tests.','Remote','Internship',90000,150000,'2027-02-20'),
(1,2,'Graphic Designer','Design digital assets for campaigns.','Bengaluru','Part-time',180000,300000,'2027-02-18'),
(1,1,'QA Engineer','Test web applications and report defects.','Coimbatore','Full-time',280000,450000,'2027-02-22'),
(1,3,'Content Writer','Create clear technical and marketing content.','Remote','Part-time',150000,240000,'2027-02-28'),
(1,1,'Cloud Support Associate','Assist with cloud infrastructure monitoring.','Hyderabad','Full-time',320000,520000,'2027-03-02'),
(1,4,'Sales Intern','Support lead generation and customer outreach.','Chennai','Internship',70000,100000,'2027-03-05'),
(1,5,'Talent Acquisition Intern','Support candidate screening and onboarding.','Remote','Internship',80000,110000,'2027-03-08'),
(1,1,'Frontend Developer','Build and maintain frontend components.','Bengaluru','Full-time',400000,650000,'2027-03-10'),
(1,2,'Product Designer','Own user flows and design systems.','Coimbatore','Full-time',380000,620000,'2027-03-12');
