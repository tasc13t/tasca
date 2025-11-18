import { useQuery, useMutation } from "@tanstack/react-query";
import { Media, SiteStats } from "@shared/schema";
import { MediaCard } from "@/components/media-card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Eye } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useEffect } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Home() {
  const { data: mediaItems, isLoading, error } = useQuery<Media[]>({
    queryKey: ["/api/media"],
  });

  const { data: siteStats } = useQuery<SiteStats>({
    queryKey: ["/api/stats"],
  });

  const visitMutation = useMutation({
    mutationFn: () => apiRequest("/api/stats/visit", "POST"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
  });

  useEffect(() => {
    visitMutation.mutate();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground lg:text-5xl" data-testid="text-page-title">
              Tasca - 2025
            </h1>
            <p className="mt-4 text-lg text-muted-foreground" data-testid="text-subtitle">
               Luiz Tasca - Explanado!
            </p>
            <div className="mt-4 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
              {mediaItems && (
                <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground" data-testid="text-total-count">
                  {mediaItems.length} {mediaItems.length === 1 ? 'Item Disponível' : 'Itens Disponíveis'}
                </p>
              )}
              {siteStats && (
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground" data-testid="text-visitor-count">
                  <Eye className="h-4 w-4" />
                  <span>
                    {siteStats.totalVisits.toLocaleString('pt-BR')} {siteStats.totalVisits === 1 ? 'Visitante' : 'Visitantes'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="space-y-4" data-testid={`skeleton-card-${index}`}>
                <Skeleton className="aspect-video w-full rounded-xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <Alert variant="destructive" data-testid="alert-error">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Erro ao carregar mídias</AlertTitle>
            <AlertDescription>
              Não foi possível carregar as mídias. Por favor, tente novamente mais tarde.
            </AlertDescription>
          </Alert>
        )}

        {/* Media Grid */}
        {mediaItems && mediaItems.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8" data-testid="media-grid">
            {mediaItems.map((media) => (
              <MediaCard key={media.id} media={media} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {mediaItems && mediaItems.length === 0 && (
          <div className="py-20 text-center" data-testid="empty-state">
            <p className="text-lg text-muted-foreground">
              Nenhuma mídia disponível no momento.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t bg-card">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <p className="text-center text-sm text-muted-foreground" data-testid="text-footer">
            © Façã Download - O site vai ser desligado em instantes.
          </p>
        </div>
      </footer>
    </div>
  );
}
