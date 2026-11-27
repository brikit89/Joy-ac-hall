import { Navigate, useParams } from "react-router-dom";
import { RoomLayout } from "@/components/RoomLayout";
import { RoomDetailContent } from "@/components/RoomDetailContent";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import routesMeta from "@/data/routesMeta.json";
import { buildRoomJsonLd } from "@/lib/roomJsonLd";
import { buildRoomMeta, getRoomBySlug } from "@/lib/rooms";

const RoomPage = () => {
  const { slug = "" } = useParams<{ slug: string }>();

  const room = getRoomBySlug(slug);

  const path = `/rooms/${slug}`;

  const routeMeta = (
    routesMeta as Record<string, Partial<ReturnType<typeof buildRoomMeta>>>
  )[path];
  const meta = room ? { ...buildRoomMeta(room), ...routeMeta } : null;

  useDocumentMeta(
    room && meta
      ? {
          ...meta,
          jsonLd: buildRoomJsonLd(room),
        }
      : {
          title: "Room not found | Joy AC Hall",
          description: "This room could not be found.",
          canonical: `https://joyachall.com${path}`,
        },
  );

  if (!room) {
    return <Navigate to="/" replace />;
  }

  return (
    <RoomLayout>
      <RoomDetailContent room={room} />
    </RoomLayout>
  );
};

export default RoomPage;
