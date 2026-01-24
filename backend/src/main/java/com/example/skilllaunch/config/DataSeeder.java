package com.example.skilllaunch.config;

import com.example.skilllaunch.entity.Workshop;
import com.example.skilllaunch.repository.WorkshopRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataSeeder implements CommandLineRunner {

        private final WorkshopRepository workshopRepository;
        private final com.example.skilllaunch.repository.UserRepository userRepository;
        private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

        public DataSeeder(WorkshopRepository workshopRepository,
                        com.example.skilllaunch.repository.UserRepository userRepository,
                        org.springframework.security.crypto.password.PasswordEncoder passwordEncoder) {
                this.workshopRepository = workshopRepository;
                this.userRepository = userRepository;
                this.passwordEncoder = passwordEncoder;
        }

        @Override
        public void run(String... args) throws Exception {
                if (!userRepository.existsByEmail("admin@skilllaunch.com")) {
                        com.example.skilllaunch.entity.User admin = new com.example.skilllaunch.entity.User();
                        admin.setName("Admin User");
                        admin.setEmail("admin@skilllaunch.com");
                        admin.setPassword(passwordEncoder.encode("admin123"));
                        admin.setRole(com.example.skilllaunch.entity.User.Role.ADMIN);
                        userRepository.save(admin);
                        System.out.println("Seeded admin user: admin@skilllaunch.com");
                }

                if (workshopRepository.count() < 10) {
                        createWorkshop("Mastering React 2026",
                                        "Learn the latest features of React including Server Components.",
                                        49.99, 10, "React+Masterclass");
                        createWorkshop("Spring Boot Microservices",
                                        "Build scalable systems with Spring Boot 3.2 and Cloud.", 79.99,
                                        15, "Spring+Boot");
                        createWorkshop("Advanced CSS Animations", "Create stunning visual effects with pure CSS.",
                                        29.99, 5,
                                        "CSS+Magic");

                        createWorkshop("Node.js Performance", "Optimize your Node.js apps for scale.", 59.99, 12,
                                        "NodeJS");
                        createWorkshop("UI/UX Design Principles",
                                        "Learn to design beautiful and functional interfaces.", 39.99, 8,
                                        "UI+UX");
                        createWorkshop("Python for Data Science", "Analyze data with Pandas, NumPy and Matplotlib.",
                                        69.99, 20,
                                        "Python+Data");
                        createWorkshop("Docker & Kubernetes", "Containerization and Orchestration for DevOps.", 89.99,
                                        25,
                                        "Docker+K8s");
                        createWorkshop("GraphQL with Apollo", "Efficient data fetching for modern apps.", 44.99, 18,
                                        "GraphQL");
                        createWorkshop("Cybersecurity Essentials", "Protect your applications from common threats.",
                                        74.99, 30,
                                        "Security");
                        createWorkshop("AWS Cloud Architect", "Design scalable cloud solutions on AWS.", 99.99, 40,
                                        "AWS+Cloud");
                        createWorkshop("React Native Mobile Dev", "Build iOS and Android apps with React.", 54.99, 14,
                                        "React+Native");
                        createWorkshop("Agile Project Management", "Scrum and Kanban mastery for teams.", 29.99, 7,
                                        "Agile");
                        createWorkshop("Blockchain Development", "Smart contracts and DApps with Solidity.", 109.99, 45,
                                        "Blockchain");

                        System.out.println("Seeded workshops. Total count: " + workshopRepository.count());
                }
        }

        private void createWorkshop(String title, String description, double price, int daysFromNow, String imgText) {
                if (workshopRepository.findAll().stream().anyMatch(w -> w.getTitle().equals(title))) {
                        return;
                }
                Workshop w = new Workshop();
                w.setTitle(title);
                w.setDescription(description);
                w.setDate(LocalDateTime.now().plusDays(daysFromNow));
                w.setPrice(price);
                w.setImageUrl("https://dummyimage.com/600x400/000/fff&text=" + imgText);
                workshopRepository.save(w);
        }
}
