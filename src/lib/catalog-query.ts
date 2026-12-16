import { queryOptions } from "@tanstack/react-query";
import { getMajorDetail } from "./catalog.functions";
import type { JurusanId } from "./jurusan";
export const majorDetailOptions = (id: JurusanId) => queryOptions({
  queryKey: ["major-detail", id], queryFn: () => getMajorDetail({ data: { id } }), staleTime: 5 * 60 * 1000,
});
