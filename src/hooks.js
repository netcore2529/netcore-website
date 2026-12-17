import { useEffect } from "react";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | NetCore Technologies`
      : "NetCore Technologies | IT Services in Bengaluru";
  }, [title]);
}
