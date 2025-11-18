import { useState } from "react";
import { Media } from "@shared/schema";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Eye, FileText, Image as ImageIcon, Video } from "lucide-react";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface MediaCardProps {
  media: Media;
}

export function MediaCard({ media }: MediaCardProps) {
  const { toast } = useToast();
  const [localViews, setLocalViews] = useState(media.views);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      
      // Use the download API endpoint which handles view increment
      const link = document.createElement("a");
      link.href = `/api/media/${media.id}/download`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Update local view count optimistically
      setLocalViews((prev) => prev + 1);
      
      // Invalidate cache to get updated data after a brief delay
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["/api/media"] });
        setIsDownloading(false);
      }, 1000);

      toast({
        title: "Download iniciado",
        description: `Fazendo download de "${media.title}"`,
      });
    } catch (error) {
      setIsDownloading(false);
      toast({
        title: "Erro ao fazer download",
        description: "Não foi possível iniciar o download. Tente novamente.",
        variant: "destructive",
      });
    }
  };

  const getMediaIcon = () => {
    switch (media.type) {
      case "image":
        return <ImageIcon className="h-12 w-12 text-muted-foreground" />;
      case "video":
        return <Video className="h-12 w-12 text-muted-foreground" />;
      case "document":
        return <FileText className="h-12 w-12 text-muted-foreground" />;
      default:
        return <FileText className="h-12 w-12 text-muted-foreground" />;
    }
  };

  const getMediaTypeLabel = () => {
    switch (media.type) {
      case "image":
        return "Imagem";
      case "video":
        return "Vídeo";
      case "document":
        return "Documento";
      default:
        return "Arquivo";
    }
  };

  return (
    <Card 
      className="group overflow-hidden transition-all hover-elevate active-elevate-2" 
      data-testid={`card-media-${media.id}`}
    >
      <CardHeader className="p-0">
        {/* Media Preview */}
        <div className="relative aspect-video bg-muted flex items-center justify-center overflow-hidden">
          {media.thumbnailUrl ? (
            <img
              src={media.thumbnailUrl}
              alt={media.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-testid={`img-thumbnail-${media.id}`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2">
              {getMediaIcon()}
              <Badge variant="secondary" data-testid={`badge-type-${media.id}`}>
                {getMediaTypeLabel()}
              </Badge>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Title */}
        <h3 className="text-xl font-semibold text-card-foreground line-clamp-2" data-testid={`text-title-${media.id}`}>
          {media.title}
        </h3>

        {/* Description */}
        {media.description && (
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2" data-testid={`text-description-${media.id}`}>
            {media.description}
          </p>
        )}

        {/* View Counter */}
        <div className="mt-4 flex items-center gap-2" data-testid={`counter-views-${media.id}`}>
          <Eye className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Visualizações:
          </span>
          <span className="text-2xl font-bold text-foreground" data-testid={`text-view-count-${media.id}`}>
            {localViews.toLocaleString('pt-BR')}
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        {/* Download Button */}
        <Button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full"
          size="lg"
          data-testid={`button-download-${media.id}`}
        >
          <Download className="mr-2 h-4 w-4" />
          {isDownloading ? "Preparando..." : "Download"}
        </Button>
      </CardFooter>
    </Card>
  );
}
