<?php

namespace App\Repository\Contract;

use App\Entity\AvailabilitySlot;

interface AvailabilityRepositoryInterface
{
    /**
     * @return AvailabilitySlot[]
     */
    public function findAllSlots(): array;

    public function findById(int $id): ?AvailabilitySlot;

    /**
     * @return AvailabilitySlot[]
     */
    public function findByUser(int $userId): array;

    public function save(AvailabilitySlot $slot): void;

    public function delete(AvailabilitySlot $slot): void;
}
