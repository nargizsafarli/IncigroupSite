<?php
namespace App\Pro\Logs\File;

class DummyLogs
{
    public function __construct(mixed ...$args)
    {
    }

    public function __call(string $name, array $arguments): mixed
    {
        return null;
    }

    public function listLogsAtDate(mixed ...$args): mixed
    {
        return null;
    }

    public function listDatesSearch(mixed ...$args): array
    {
        return [];
    }

    public function getDetail(mixed ...$args): mixed
    {
        return null;
    }

    public function getSummary(mixed ...$args): mixed
    {
        return null;
    }

    public function getSummaryTime(mixed ...$args): mixed
    {
        return null;
    }

    public function getSummaryFileContent(mixed ...$args): string
    {
        return '[]';
    }
}

class TransactionLogs extends DummyLogs
{
}

class DeliveryLogs extends DummyLogs
{
}

class ConnectionLogs extends DummyLogs
{
}
