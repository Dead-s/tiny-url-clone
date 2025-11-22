import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  CircularProgress,
  Button,
  Card,
  CardContent,
  Divider,
  IconButton,
  Tooltip,
  Snackbar,
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  ContentCopy as CopyIcon,
  OpenInNew as OpenInNewIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  Link as LinkIcon,
} from "@mui/icons-material";
import { api } from "../services/api";
import { NotFound } from "../components/NotFound";
import type { Link } from "../types";

export function StatsPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [link, setLink] = useState<Link | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

  useEffect(() => {
    const fetchLink = async () => {
      if (!code) {
        setError("No code provided");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await api.getLink(code);
        setLink(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load link");
      } finally {
        setLoading(false);
      }
    };

    fetchLink();
  }, [code]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(true);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Never";
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error || !link) {
    return <NotFound />;
  }

  const shortUrl = `${API_BASE_URL}/${link.code}`;

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/")}
        sx={{ mb: 3 }}
      >
        Back to Dashboard
      </Button>

      <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mb: 3 }}>
        Link Statistics
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 3,
          }}
        >
          <Card>
            <CardContent sx={{ textAlign: "center" }}>
              <TrendingUpIcon
                sx={{ fontSize: 48, color: "primary.main", mb: 1 }}
              />
              <Typography variant="h3" sx={{ fontWeight: 600, mb: 1 }}>
                {link.total_clicks}
              </Typography>
              <Typography color="text.secondary">Total Clicks</Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ textAlign: "center" }}>
              <ScheduleIcon
                sx={{ fontSize: 48, color: "success.main", mb: 1 }}
              />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                {formatDate(link.created_at)}
              </Typography>
              <Typography color="text.secondary">Created At</Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ textAlign: "center" }}>
              <LinkIcon sx={{ fontSize: 48, color: "info.main", mb: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                {formatDate(link.last_clicked_at)}
              </Typography>
              <Typography color="text.secondary">Last Clicked</Typography>
            </CardContent>
          </Card>
        </Box>

        <Box>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Link Details
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Box sx={{ mb: 3 }}>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                sx={{ mb: 1 }}
              >
                Short Code
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  bgcolor: "grey.100",
                  p: 2,
                  borderRadius: 1,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    flexGrow: 1,
                    fontFamily: "monospace",
                    wordBreak: "break-all",
                  }}
                >
                  {link.code}
                </Typography>
                <Tooltip title="Copy code">
                  <IconButton onClick={() => handleCopy(link.code)}>
                    <CopyIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                sx={{ mb: 1 }}
              >
                Short URL
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  bgcolor: "grey.100",
                  p: 2,
                  borderRadius: 1,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{ flexGrow: 1, wordBreak: "break-all" }}
                >
                  {shortUrl}
                </Typography>
                <Tooltip title="Copy URL">
                  <IconButton onClick={() => handleCopy(shortUrl)}>
                    <CopyIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Open in new tab">
                  <IconButton onClick={() => window.open(shortUrl, "_blank")}>
                    <OpenInNewIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            <Box>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                sx={{ mb: 1 }}
              >
                Target URL
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  bgcolor: "grey.100",
                  p: 2,
                  borderRadius: 1,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{ flexGrow: 1, wordBreak: "break-all" }}
                >
                  {link.target_url}
                </Typography>
                <Tooltip title="Copy URL">
                  <IconButton onClick={() => handleCopy(link.target_url)}>
                    <CopyIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Open in new tab">
                  <IconButton
                    onClick={() => window.open(link.target_url, "_blank")}
                  >
                    <OpenInNewIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Box>

      <Snackbar
        open={copySuccess}
        autoHideDuration={2000}
        onClose={() => setCopySuccess(false)}
        message="Copied to clipboard!"
      />
    </Box>
  );
}
