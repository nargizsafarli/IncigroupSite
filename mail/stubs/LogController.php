<?php
namespace App\API\Controller;

use App\API\Tools\RawLogPaginator;
use App\Base\Redis\Redis;
use FOS\RestBundle\Controller\AbstractFOSRestController;
use Psr\Log\LoggerInterface;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use OpenApi\Annotations as OA;
use FOS\RestBundle\Controller\Annotations as Rest;
use FOS\RestBundle\Controller\Annotations\QueryParam;

/**
 * Free-image stub: original LogController autowires PRO-only classes and
 * kills the whole Symfony container on Railway.
 */
class LogController extends AbstractFOSRestController
{
    public function __construct(protected Redis $redis)
    {
    }

    /**
     * @Rest\Get("/api/v1/logs")
     * @Rest\View()
     * @OA\Response(description="Successful response", response=200)
     * @QueryParam(name="date", requirements="[\d-]+", nullable=false)
     * @QueryParam(name="query", nullable=true)
     * @QueryParam(name="page", requirements="\d+", default="1")
     * @QueryParam(name="paging", requirements="\d+", default="15")
     */
    public function getLogsAction(string $date, ?string $query = null, ?int $page = 1, ?int $paging = 15): RawLogPaginator
    {
        throw new NotFoundHttpException('Logs unavailable on this build');
    }

    /**
     * @Rest\Get("/api/v1/logs/search")
     * @Rest\View()
     * @OA\Response(description="Successful response", response=200)
     * @QueryParam(name="query", nullable=false)
     * @QueryParam(name="limit", requirements="\d+", default="100")
     */
    public function getLogsSearchAction(string $query, ?int $limit = 100): array
    {
        throw new NotFoundHttpException('Logs unavailable on this build');
    }

    /**
     * @Rest\Get("/api/v1/logs/{id}")
     * @Rest\View()
     * @OA\Response(description="Successful response", response=200)
     */
    public function getLogDetailAction(string $id, LoggerInterface $logger): array
    {
        throw new NotFoundHttpException('Logs unavailable on this build');
    }

    /**
     * @Rest\Get("/api/v1/logs/{id}/summary")
     * @Rest\View()
     * @OA\Response(description="Successful response", response=200)
     */
    public function getLogSummaryAction(string $id): Response
    {
        throw new NotFoundHttpException('Logs unavailable on this build');
    }
}
