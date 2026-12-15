<?php

namespace App\Command;

use App\Entity\AvailabilitySlot;
use App\Entity\Enum\SessionStatus;
use App\Entity\Enum\UserSkillIntent;
use App\Entity\Enum\UserSkillLevel;
use App\Entity\Project;
use App\Entity\Review;
use App\Entity\Session;
use App\Entity\Skill;
use App\Entity\User;
use App\Entity\UserSkill;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

#[AsCommand(
    name: 'app:seed-demo-data',
    description: 'Seeds the database with realistic demo mentors, skills, sessions, and reviews for thesis demo'
)]
class SeedDemoDataCommand extends Command
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly UserPasswordHasherInterface $passwordHasher
    ) {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $io->title('Seeding demo data for SkillExchange...');

        // 1. Seed Skills
        $skillData = [
            ['name' => 'PHP', 'category' => 'Backend Development', 'description' => 'Modern PHP 8.x development, clean code, and object-oriented principles.'],
            ['name' => 'Symfony', 'category' => 'Backend Development', 'description' => 'Enterprise Symfony framework, Dependency Injection, Doctrine ORM, and REST APIs.'],
            ['name' => 'React.js', 'category' => 'Frontend Development', 'description' => 'Modern React, Hooks, state management, and Component architecture.'],
            ['name' => 'TypeScript', 'category' => 'Frontend Development', 'description' => 'Strict typing, advanced generics, and scalable application development.'],
            ['name' => 'Python', 'category' => 'Data & Backend', 'description' => 'Python scripting, data pipelines, automation, and API services.'],
            ['name' => 'UI/UX Design', 'category' => 'Design', 'description' => 'User-centric design systems, Figma workflows, and high-fidelity wireframing.'],
            ['name' => 'Docker', 'category' => 'DevOps', 'description' => 'Containerization, microservice local development, and compose orchestration.'],
        ];

        $skills = [];
        $skillRepo = $this->entityManager->getRepository(Skill::class);
        foreach ($skillData as $sd) {
            $skill = $skillRepo->findOneBy(['name' => $sd['name']]);
            if ($skill === null) {
                $skill = new Skill();
                $skill->setName($sd['name']);
                $skill->setCategory($sd['category']);
                $skill->setDescription($sd['description']);
                $this->entityManager->persist($skill);
            }
            $skills[$sd['name']] = $skill;
        }
        $this->entityManager->flush();
        $io->note('Skills synchronized.');

        // 2. Seed Users
        $usersData = [
            [
                'email' => 'marko@skillexchange.dev',
                'username' => 'marko',
                'slug' => 'marko',
                'title' => 'Software Engineering Student',
                'bio' => 'Master\'s student passionate about building scalable full-stack web applications and mastering modern software architecture.',
                'location' => 'Skopje, MK (CET)',
                'timezone' => 'Europe/Skopje',
                'avatarUrl' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
                'isVerified' => true,
                'teach' => [],
                'learn' => ['Symfony', 'React.js', 'UI/UX Design'],
            ],
            [
                'email' => 'sarah@skillexchange.dev',
                'username' => 'sarah-jenkins',
                'slug' => 'sarah-jenkins',
                'title' => 'Lead Software Architect @ FinTech Systems',
                'bio' => '10+ years architecting enterprise applications with PHP, Symfony, and Cloud native infrastructure. Passionate about domain-driven design and mentoring engineers.',
                'location' => 'Berlin, Germany (CET)',
                'timezone' => 'Europe/Berlin',
                'avatarUrl' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
                'isVerified' => true,
                'teach' => [
                    ['skill' => 'PHP', 'level' => UserSkillLevel::Expert],
                    ['skill' => 'Symfony', 'level' => UserSkillLevel::Expert],
                    ['skill' => 'Docker', 'level' => UserSkillLevel::Advanced],
                ],
                'learn' => ['Python'],
            ],
            [
                'email' => 'alex@skillexchange.dev',
                'username' => 'alex-chen',
                'slug' => 'alex-chen',
                'title' => 'Senior UX & Frontend Engineer @ TechFlow',
                'bio' => 'Bridging the gap between design systems and frontend performance. Deep expertise in React, TypeScript, and accessible component architectures.',
                'location' => 'San Francisco, CA (PST)',
                'timezone' => 'America/Los_Angeles',
                'avatarUrl' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
                'isVerified' => true,
                'teach' => [
                    ['skill' => 'React.js', 'level' => UserSkillLevel::Expert],
                    ['skill' => 'TypeScript', 'level' => UserSkillLevel::Expert],
                    ['skill' => 'UI/UX Design', 'level' => UserSkillLevel::Advanced],
                ],
                'learn' => ['Docker'],
            ],
            [
                'email' => 'david@skillexchange.dev',
                'username' => 'david-chen',
                'slug' => 'david-chen',
                'title' => 'Cloud Solutions Architect & DevOps Lead',
                'bio' => 'Specializing in continuous deployment, container orchestrations, and high-performance Python backends. I mentor engineers aiming for senior infrastructure roles.',
                'location' => 'London, UK (GMT)',
                'timezone' => 'Europe/London',
                'avatarUrl' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
                'isVerified' => true,
                'teach' => [
                    ['skill' => 'Docker', 'level' => UserSkillLevel::Expert],
                    ['skill' => 'Python', 'level' => UserSkillLevel::Advanced],
                    ['skill' => 'PHP', 'level' => UserSkillLevel::Advanced],
                ],
                'learn' => ['React.js'],
            ],
        ];

        $userRepo = $this->entityManager->getRepository(User::class);
        $userSkillRepo = $this->entityManager->getRepository(UserSkill::class);
        $users = [];

        foreach ($usersData as $ud) {
            $user = $userRepo->findOneBy(['email' => $ud['email']]) ?? $userRepo->findOneBy(['username' => $ud['username']]);
            if ($user === null) {
                $user = new User();
                $user->setCreatedAt(new \DateTime());
            }

            $user->setEmail($ud['email']);
            $user->setUsername($ud['username']);
            $user->setSlug($ud['slug']);

            $user->setTitle($ud['title']);
            $user->setBio($ud['bio']);
            $user->setLocation($ud['location']);
            $user->setTimezone($ud['timezone']);
            $user->setAvatarUrl($ud['avatarUrl']);
            $user->setIsVerified($ud['isVerified']);
            $user->setPassword($this->passwordHasher->hashPassword($user, 'password123'));
            $user->setUpdatedAt(new \DateTime());

            $this->entityManager->persist($user);
            $this->entityManager->flush();

            // Set up teach skills
            foreach ($ud['teach'] as $t) {
                $sEntity = $skills[$t['skill']];
                $existing = $userSkillRepo->findOneBy(['user' => $user, 'skill' => $sEntity, 'intent' => UserSkillIntent::Teach]);
                if ($existing === null) {
                    $us = new UserSkill();
                    $us->setUser($user);
                    $us->setSkill($sEntity);
                    $us->setIntent(UserSkillIntent::Teach);
                    $us->setLevel($t['level']);
                    $this->entityManager->persist($us);
                }
            }

            // Set up learn skills
            foreach ($ud['learn'] as $lName) {
                $sEntity = $skills[$lName];
                $existing = $userSkillRepo->findOneBy(['user' => $user, 'skill' => $sEntity, 'intent' => UserSkillIntent::Learn]);
                if ($existing === null) {
                    $us = new UserSkill();
                    $us->setUser($user);
                    $us->setSkill($sEntity);
                    $us->setIntent(UserSkillIntent::Learn);
                    $us->setLevel(UserSkillLevel::Beginner);
                    $this->entityManager->persist($us);
                }
            }

            $users[$ud['username']] = $user;
        }

        $this->entityManager->flush();
        $io->note('Users and skills synchronized.');

        // 3. Availability Slots for Mentors
        $availRepo = $this->entityManager->getRepository(AvailabilitySlot::class);
        foreach (['sarah-jenkins', 'alex-chen', 'david-chen'] as $mName) {
            $mentor = $users[$mName];
            $existingSlots = $availRepo->findBy(['user' => $mentor]);
            if (empty($existingSlots)) {
                for ($day = 1; $day <= 5; $day += 2) {
                    $slot = new AvailabilitySlot();
                    $slot->setUser($mentor);
                    $slot->setDayOfWeek($day);
                    $slot->setStartTime(new \DateTime('14:00:00'));
                    $slot->setEndTime(new \DateTime('18:00:00'));
                    $slot->setTimezone($mentor->getTimezone() ?? 'UTC');
                    $slot->setEnabled(true);
                    $this->entityManager->persist($slot);
                }
            }
        }
        $this->entityManager->flush();

        // 4. Seed Projects for Mentors
        $projectRepo = $this->entityManager->getRepository(Project::class);
        $sarah = $users['sarah-jenkins'];
        if ($projectRepo->findOneBy(['user' => $sarah]) === null) {
            $proj1 = new Project();
            $proj1->setUser($sarah);
            $proj1->setTitle('Symfony Clean Architecture Kit');
            $proj1->setDescription('Open-source starter kit illustrating Clean Architecture, CQRS, and Domain-Driven Design in Symfony 7.');
            $proj1->setImageUrl('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80');
            $proj1->setOpenSource(true);
            $proj1->setTags(['Symfony', 'Clean Architecture', 'DDD']);
            $proj1->setCreatedAt(new \DateTime('-30 days'));
            $proj1->setUpdatedAt(new \DateTime('-30 days'));
            $this->entityManager->persist($proj1);
        }

        $alex = $users['alex-chen'];
        if ($projectRepo->findOneBy(['user' => $alex]) === null) {
            $proj2 = new Project();
            $proj2->setUser($alex);
            $proj2->setTitle('Nexus UI Design System');
            $proj2->setDescription('Accessible React component library with 40+ production-tested tokens and keyboard-first interactions.');
            $proj2->setImageUrl('https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80');
            $proj2->setOpenSource(true);
            $proj2->setTags(['React', 'TypeScript', 'Design Systems']);
            $proj2->setCreatedAt(new \DateTime('-45 days'));
            $proj2->setUpdatedAt(new \DateTime('-45 days'));
            $this->entityManager->persist($proj2);
        }
        $this->entityManager->flush();

        // 5. Seed Demo Sessions
        $sessionRepo = $this->entityManager->getRepository(Session::class);
        $marko = $users['marko'];

        // Session 1: Completed Session (for reviews and stats)
        $completedSession = $sessionRepo->findOneBy(['title' => 'Advanced Symfony ORM Performance']);
        if ($completedSession === null) {
            $completedSession = new Session();
            $completedSession->setLearner($marko);
            $completedSession->setMentor($sarah);
            $completedSession->setSkill($skills['Symfony']);
            $completedSession->setTitle('Advanced Symfony ORM Performance');
            $completedSession->setNotes('Deep dive into Doctrine N+1 query problem, hydration caches, and query optimizers.');
            $completedSession->setScheduledAt(new \DateTime('-7 days 15:00:00'));
            $completedSession->setDuration(60);
            $completedSession->setStatus(SessionStatus::Completed);
            $completedSession->setMeetingUrl('https://meet.jit.si/skillexchange-demo-completed');
            $completedSession->setCreatedAt(new \DateTime('-8 days'));
            $completedSession->setUpdatedAt(new \DateTime('-7 days'));
            $this->entityManager->persist($completedSession);
            $this->entityManager->flush();

            // Review for this completed session
            $reviewRepo = $this->entityManager->getRepository(Review::class);
            $review = new Review();
            $review->setSession($completedSession);
            $review->setReviewer($marko);
            $review->setReviewee($sarah);
            $review->setRating(5.0);
            $review->setComment('Incredible session! Sarah explained Doctrine internals and query optimization strategies clearly. Highly recommended!');
            $review->setCreatedAt(new \DateTime('-6 days'));
            $review->setUpdatedAt(new \DateTime('-6 days'));
            $this->entityManager->persist($review);
            $this->entityManager->flush();
        }

        // Session 2: Upcoming Accepted Session
        $upcomingSession = $sessionRepo->findOneBy(['title' => 'React Architecture & State Strategy']);
        if ($upcomingSession === null) {
            $upcomingSession = new Session();
            $upcomingSession->setLearner($marko);
            $upcomingSession->setMentor($alex);
            $upcomingSession->setSkill($skills['React.js']);
            $upcomingSession->setTitle('React Architecture & State Strategy');
            $upcomingSession->setNotes('Reviewing modular folder layout and custom hooks for client-side caching.');
            $upcomingSession->setScheduledAt(new \DateTime('+2 days 14:00:00'));
            $upcomingSession->setDuration(45);
            $upcomingSession->setStatus(SessionStatus::Accepted);
            $upcomingSession->setMeetingUrl('https://meet.jit.si/skillexchange-demo-react');
            $upcomingSession->setCreatedAt(new \DateTime('-1 day'));
            $upcomingSession->setUpdatedAt(new \DateTime('-1 day'));
            $this->entityManager->persist($upcomingSession);
        }

        // Session 3: Pending Session
        $david = $users['david-chen'];
        $pendingSession = $sessionRepo->findOneBy(['title' => 'Docker & Cloud Deployment Walkthrough']);
        if ($pendingSession === null) {
            $pendingSession = new Session();
            $pendingSession->setLearner($marko);
            $pendingSession->setMentor($david);
            $pendingSession->setSkill($skills['Docker']);
            $pendingSession->setTitle('Docker & Cloud Deployment Walkthrough');
            $pendingSession->setNotes('Guidance on containerizing a Symfony API and React frontend for production.');
            $pendingSession->setScheduledAt(new \DateTime('+4 days 16:00:00'));
            $pendingSession->setDuration(60);
            $pendingSession->setStatus(SessionStatus::Pending);
            $pendingSession->setCreatedAt(new \DateTime('-2 hours'));
            $pendingSession->setUpdatedAt(new \DateTime('-2 hours'));
            $this->entityManager->persist($pendingSession);
        }

        $this->entityManager->flush();

        $io->success('Demo database seeded successfully!');
        $io->table(
            ['User', 'Role', 'Email', 'Password', 'Teaching'],
            [
                ['marko', 'Learner (Demo user)', 'marko@skillexchange.dev', 'password123', '—'],
                ['sarah-jenkins', 'Mentor (PHP/Symfony)', 'sarah@skillexchange.dev', 'password123', 'PHP, Symfony, Docker'],
                ['alex-chen', 'Mentor (React/UX)', 'alex@skillexchange.dev', 'password123', 'React.js, TypeScript, UI/UX Design'],
                ['david-chen', 'Mentor (Docker/DevOps)', 'david@skillexchange.dev', 'password123', 'Docker, Python, PHP'],
            ]
        );

        return Command::SUCCESS;
    }
}
