<?php

namespace App\Service\User;

use App\Entity\User;
use App\Repository\Contract\UserRepositoryInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;
use Symfony\Component\Security\Core\Exception\UserNotFoundException;
use Symfony\Component\Validator\Validator\ValidatorInterface;

class UserService
{
    public function __construct(
        private readonly UserRepositoryInterface $userRepository,
        private readonly UserPasswordHasherInterface $passwordHasher,
        private readonly Security $security,
        private readonly ValidatorInterface $validator
    ) {}

    public function register(array $data): User
    {
        $user = new User();
        $user->setUsername((string) $data['username']);
        $user->setEmail((string) $data['email']);
        $user->setPassword($this->passwordHasher->hashPassword($user, $this->requirePassword($data)));
        $user->setBio($data['bio'] ?? null);
        $user->setSlug($this->generateUniqueSlug($user->getUsername()));
        $user->setIsVerified(false);
        $user->setCreatedAt(new \DateTime());
        $user->setUpdatedAt(new \DateTime());

        $this->validateUser($user);
        $this->userRepository->save($user);

        return $user;
    }

    public function getCurrentUser(): User
    {
        $currentUser = $this->security->getUser();
        if (!$currentUser instanceof User) {
            throw new AccessDeniedException('Unauthorized.');
        }

        $userId = $currentUser->getId();
        if ($userId === null) {
            throw new AccessDeniedException('Unauthorized.');
        }

        $user = $this->userRepository->findById($userId);
        if ($user === null) {
            throw new UserNotFoundException('User not found.');
        }

        return $user;
    }

    /**
     * @return User[]
     */
    public function getAllUsers(): array
    {
        return $this->userRepository->findAllUsers();
    }

    public function getUserById(int $id): ?User
    {
        return $this->userRepository->findById($id);
    }

    public function getUserBySlug(string $slug): ?User
    {
        return $this->userRepository->findBySlug($slug);
    }

    public function createUser(array $data): User
    {
        $username = trim((string) ($data['username'] ?? ''));
        $email = trim((string) ($data['email'] ?? ''));

        if ($username === '' || $email === '') {
            throw new \InvalidArgumentException('username and email are required.');
        }

        if ($this->userRepository->findByUsername($username) !== null) {
            throw new \InvalidArgumentException('Username already exists.');
        }

        if ($this->userRepository->findByEmail($email) !== null) {
            throw new \InvalidArgumentException('Email already exists.');
        }

        $user = new User();
        $user->setUsername($username);
        $user->setEmail($email);
        $user->setPassword($this->passwordHasher->hashPassword($user, $this->requirePassword($data)));
        $this->applyProfileFields($user, $data);
        $user->setSlug($this->generateUniqueSlug($username));
        $user->setIsVerified((bool) ($data['isVerified'] ?? false));
        $user->setCreatedAt(new \DateTime());
        $user->setUpdatedAt(new \DateTime());

        $this->validateUser($user);
        $this->userRepository->save($user);

        return $user;
    }

    public function updateUser(User $user, array $data): User
    {
        if (array_key_exists('username', $data) && $data['username'] !== null) {
            $user->setUsername((string) $data['username']);
        }

        if (array_key_exists('email', $data) && $data['email'] !== null) {
            $user->setEmail((string) $data['email']);
        }

        if (array_key_exists('password', $data) && $data['password'] !== null && $data['password'] !== '') {
            $user->setPassword($this->passwordHasher->hashPassword($user, (string) $data['password']));
        }

        $this->applyProfileFields($user, $data);
        $user->setUpdatedAt(new \DateTime());

        $this->validateUser($user);
        $this->userRepository->save($user);

        return $user;
    }

    public function updateUserById(int $id, array $data): ?User
    {
        $user = $this->userRepository->findById($id);
        if ($user === null) {
            return null;
        }

        if (array_key_exists('isVerified', $data)) {
            $user->setIsVerified((bool) $data['isVerified']);
        }

        return $this->updateUser($user, $data);
    }

    public function deleteUser(User $user): void
    {
        $this->userRepository->delete($user);
    }

    public function deleteUserById(int $id): bool
    {
        $user = $this->userRepository->findById($id);
        if ($user === null) {
            return false;
        }

        $this->userRepository->delete($user);

        return true;
    }

    private function applyProfileFields(User $user, array $data): void
    {
        if (array_key_exists('bio', $data)) {
            $user->setBio($data['bio'] !== null ? (string) $data['bio'] : null);
        }

        if (array_key_exists('title', $data)) {
            $user->setTitle($data['title'] !== null ? (string) $data['title'] : null);
        }

        if (array_key_exists('location', $data)) {
            $user->setLocation($data['location'] !== null ? (string) $data['location'] : null);
        }

        if (array_key_exists('timezone', $data)) {
            $user->setTimezone($data['timezone'] !== null ? (string) $data['timezone'] : null);
        }

        if (array_key_exists('avatarUrl', $data)) {
            $user->setAvatarUrl($data['avatarUrl'] !== null ? (string) $data['avatarUrl'] : null);
        }
    }

    private function requirePassword(array $data): string
    {
        $password = (string) ($data['password'] ?? '');
        if (trim($password) === '') {
            throw new \InvalidArgumentException('password is required.');
        }

        if (\strlen($password) < 6) {
            throw new \InvalidArgumentException('password must be at least 6 characters long.');
        }

        return $password;
    }

    private function generateUniqueSlug(string $username): string
    {
        $base = strtolower(trim((string) preg_replace('/[^a-zA-Z0-9]+/', '-', $username), '-'));
        if ($base === '') {
            $base = 'user';
        }

        $slug = $base;
        $suffix = 2;
        while ($this->userRepository->findBySlug($slug) !== null) {
            $slug = $base . '-' . $suffix;
            ++$suffix;
        }

        return $slug;
    }

    private function validateUser(User $user): void
    {
        $violations = $this->validator->validate($user);
        if (count($violations) > 0) {
            $messages = [];
            foreach ($violations as $violation) {
                $messages[] = $violation->getMessage();
            }

            throw new \InvalidArgumentException(implode(' ', $messages));
        }
    }
}
