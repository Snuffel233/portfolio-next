import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function OutdatedWarning({ date }: { date: string }) {
  const postDate = new Date(date);
  const now = new Date();
  const oneYear = 1000 * 60 * 60 * 24 * 365;
  const isOutdated = now.getTime() - postDate.getTime() > oneYear;

  if (!isOutdated) {
    return null;
  }

  return (
    <Alert variant="destructive" className="my-8">
      <AlertTitle>Outdated Content</AlertTitle>
      <AlertDescription>
        This post was published more than a year ago. The information may be outdated.
      </AlertDescription>
    </Alert>
  );
}
