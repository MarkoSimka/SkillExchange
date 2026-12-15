<?php

namespace App\Service\Availability;

use App\Entity\AvailabilitySlot;
use App\Repository\Contract\AvailabilityRepositoryInterface;
use App\Repository\Contract\UserRepositoryInterface;

class AvailabilityService
{
    public function __construct(
        private readonly AvailabilityRepositoryInterface $availabilityRepository,
        private readonly UserRepositoryInterface $userRepository
    ) {}

    /**
     * @return AvailabilitySlot[]
     */
    public function getAllSlots(): array
    {
        return $this->availabilityRepository->findAllSlots();
    }

    public function getSlotById(int $id): ?AvailabilitySlot
    {
        return $this->availabilityRepository->findById($id);
    }

    /**
     * @return AvailabilitySlot[]
     */
    public function getSlotsByUser(int $userId): array
    {
        return $this->availabilityRepository->findByUser($userId);
    }

    public function createSlot(array $data): AvailabilitySlot
    {
        $userId = $this->requireIntField($data, 'userId');
        $user = $this->userRepository->findById($userId);
        if ($user === null) {
            throw new \InvalidArgumentException('User not found.');
        }

        $dayOfWeek = $this->resolveDayOfWeek($data);
        $timezone = $this->resolveTimezone($data);
        [$startTime, $endTime] = $this->resolveTimeRange($data);

        $slot = new AvailabilitySlot();
        $slot->setUser($user);
        $slot->setDayOfWeek($dayOfWeek);
        $slot->setStartTime($startTime);
        $slot->setEndTime($endTime);
        $slot->setTimezone($timezone);
        $slot->setEnabled(array_key_exists('enabled', $data) ? (bool) $data['enabled'] : true);

        $this->availabilityRepository->save($slot);

        return $slot;
    }

    public function updateSlot(int $id, array $data): ?AvailabilitySlot
    {
        $slot = $this->availabilityRepository->findById($id);
        if ($slot === null) {
            return null;
        }

        if (array_key_exists('userId', $data)) {
            $user = $this->userRepository->findById($this->requireIntField($data, 'userId'));
            if ($user === null) {
                throw new \InvalidArgumentException('User not found.');
            }

            $slot->setUser($user);
        }

        if (array_key_exists('dayOfWeek', $data)) {
            $slot->setDayOfWeek($this->resolveDayOfWeek($data));
        }

        if (array_key_exists('timezone', $data)) {
            $slot->setTimezone($this->resolveTimezone($data));
        }

        $startTime = $slot->getStartTime();
        $endTime = $slot->getEndTime();
        if (array_key_exists('startTime', $data) || array_key_exists('endTime', $data)) {
            [$startTime, $endTime] = $this->resolveTimeRange([
                'startTime' => $data['startTime'] ?? $startTime?->format('H:i'),
                'endTime' => $data['endTime'] ?? $endTime?->format('H:i'),
            ]);
            $slot->setStartTime($startTime);
            $slot->setEndTime($endTime);
        }

        if (array_key_exists('enabled', $data)) {
            $slot->setEnabled((bool) $data['enabled']);
        }

        $this->availabilityRepository->save($slot);

        return $slot;
    }

    public function deleteSlot(int $id): bool
    {
        $slot = $this->availabilityRepository->findById($id);
        if ($slot === null) {
            return false;
        }

        $this->availabilityRepository->delete($slot);

        return true;
    }

    private function requireIntField(array $data, string $field): int
    {
        if (!isset($data[$field]) || !is_numeric($data[$field])) {
            throw new \InvalidArgumentException(\sprintf('%s is required.', $field));
        }

        return (int) $data[$field];
    }

    private function resolveDayOfWeek(array $data): int
    {
        if (!isset($data['dayOfWeek']) || !is_numeric($data['dayOfWeek'])) {
            throw new \InvalidArgumentException('dayOfWeek is required.');
        }

        $dayOfWeek = (int) $data['dayOfWeek'];
        if ($dayOfWeek < 0 || $dayOfWeek > 6) {
            throw new \InvalidArgumentException('dayOfWeek must be between 0 (Sunday) and 6 (Saturday).');
        }

        return $dayOfWeek;
    }

    private function resolveTimezone(array $data): string
    {
        $timezone = (string) ($data['timezone'] ?? '');
        if ($timezone === '' || !\in_array($timezone, \DateTimeZone::listIdentifiers(), true)) {
            throw new \InvalidArgumentException('timezone must be a valid timezone identifier.');
        }

        return $timezone;
    }

    /**
     * @return \DateTimeInterface[]
     */
    private function resolveTimeRange(array $data): array
    {
        $startTime = $this->parseTime($data['startTime'] ?? null, 'startTime');
        $endTime = $this->parseTime($data['endTime'] ?? null, 'endTime');

        if ($startTime >= $endTime) {
            throw new \InvalidArgumentException('startTime must be earlier than endTime.');
        }

        return [$startTime, $endTime];
    }

    private function parseTime(mixed $value, string $field): \DateTimeInterface
    {
        if (!\is_string($value) || $value === '') {
            throw new \InvalidArgumentException(\sprintf('%s is required.', $field));
        }

        $time = \DateTime::createFromFormat('H:i', $value) ?: \DateTime::createFromFormat('H:i:s', $value);
        if ($time === false) {
            throw new \InvalidArgumentException(\sprintf('%s must be a valid time in HH:MM format.', $field));
        }

        return $time;
    }
}
