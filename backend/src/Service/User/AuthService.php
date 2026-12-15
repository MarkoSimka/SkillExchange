<?php

namespace App\Service\User;

use App\Entity\User;
use App\Repository\Contract\UserRepositoryInterface;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Security\Core\Exception\BadCredentialsException;

class AuthService
{
    public function __construct(
        private readonly UserRepositoryInterface $userRepository,
        private readonly UserPasswordHasherInterface $passwordHasher
    ) {
    }

    public function authenticate(string $email, string $password): User
    {
        $user = $this->userRepository->findByEmail($email);
        if ($user === null || !$this->passwordHasher->isPasswordValid($user, $password)) {
            throw new BadCredentialsException('Invalid credentials.');
        }

        return $user;
    }
}
