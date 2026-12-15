<?php

namespace App\Service\Project;

use App\Entity\Project;
use App\Entity\User;
use App\Repository\Contract\ProjectRepositoryInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

class ProjectService
{
    public function __construct(
        private readonly ProjectRepositoryInterface $projectRepository,
        private readonly Security $security
    ) {}

    /**
     * @return Project[]
     */
    public function getProjectsByUser(int $userId): array
    {
        return $this->projectRepository->findByUser($userId);
    }

    public function getProjectById(int $id): ?Project
    {
        return $this->projectRepository->findById($id);
    }

    public function createProject(array $data): Project
    {
        $user = $this->requireCurrentUser();

        $title = trim((string) ($data['title'] ?? ''));
        if ($title === '') {
            throw new \InvalidArgumentException('title is required.');
        }

        $project = new Project();
        $project->setUser($user);
        $project->setTitle($title);
        $project->setDescription(!empty($data['description']) ? (string) $data['description'] : null);
        $project->setImageUrl(!empty($data['imageUrl']) ? (string) $data['imageUrl'] : null);
        $project->setOpenSource(!empty($data['openSource']));
        if (array_key_exists('tags', $data)) {
            $project->setTags(is_array($data['tags']) ? array_values(array_filter($data['tags'], 'is_string')) : null);
        }

        $now = new \DateTime();
        $project->setCreatedAt($now);
        $project->setUpdatedAt($now);

        $this->projectRepository->save($project);

        return $project;
    }

    public function updateProject(int $id, array $data): ?Project
    {
        $project = $this->projectRepository->findById($id);
        if ($project === null) {
            return null;
        }

        $this->assertOwner($project);

        if (array_key_exists('title', $data)) {
            $title = trim((string) $data['title']);
            if ($title === '') {
                throw new \InvalidArgumentException('title is required.');
            }

            $project->setTitle($title);
        }

        if (array_key_exists('description', $data)) {
            $project->setDescription($data['description'] !== null ? (string) $data['description'] : null);
        }

        if (array_key_exists('imageUrl', $data)) {
            $project->setImageUrl($data['imageUrl'] !== null ? (string) $data['imageUrl'] : null);
        }

        if (array_key_exists('openSource', $data)) {
            $project->setOpenSource((bool) $data['openSource']);
        }

        if (array_key_exists('tags', $data)) {
            $project->setTags(is_array($data['tags']) ? array_values(array_filter($data['tags'], 'is_string')) : null);
        }

        $project->setUpdatedAt(new \DateTime());

        $this->projectRepository->save($project);

        return $project;
    }

    public function deleteProject(int $id): bool
    {
        $project = $this->projectRepository->findById($id);
        if ($project === null) {
            return false;
        }

        $this->assertOwner($project);
        $this->projectRepository->delete($project);

        return true;
    }

    private function assertOwner(Project $project): void
    {
        $user = $this->requireCurrentUser();
        if ($project->getUser()?->getId() !== $user->getId()) {
            throw new AccessDeniedException('You are not allowed to modify this project.');
        }
    }

    private function requireCurrentUser(): User
    {
        $user = $this->security->getUser();
        if (!$user instanceof User) {
            throw new AccessDeniedException('Unauthorized.');
        }

        return $user;
    }
}
