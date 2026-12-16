<?php
namespace App\Pro\Logs\File;

class ConnectionLogs
{
    public function __construct(mixed ...$args)
    {
    }

    public function __call(string $name, array $arguments): mixed
    {
        return null;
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
