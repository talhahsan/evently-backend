import bcrypt from "bcrypt";
import { PrismaClient, Role, EventStatus, BookingStatus, PaymentStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Admin123!", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@evently.local" },
    update: {},
    create: {
      email: "admin@evently.local",
      fullName: "Evently Admin",
      passwordHash,
      role: Role.ADMIN,
      organizerEnabled: true,
      organizerProfile: {
        create: {
          displayName: "Evently HQ",
          bio: "Seeded admin organizer profile."
        }
      }
    }
  });

  const category = await prisma.eventCategory.upsert({
    where: { name: "Technology" },
    update: {},
    create: {
      name: "Technology",
      description: "Tech, startup, and engineering events."
    }
  });

  const venue = await prisma.venue.upsert({
    where: {
      name_address: {
        name: "Fortex Arena",
        address: "123 API Street"
      }
    },
    update: {
      city: "Karachi",
      country: "Pakistan",
      capacity: 500
    },
    create: {
      name: "Fortex Arena",
      address: "123 API Street",
      city: "Karachi",
      country: "Pakistan",
      capacity: 500
    }
  });

  const event = await prisma.event.upsert({
    where: { slug: "evently-launch-meetup" },
    update: {
      title: "Evently Launch Meetup",
      summary: "Launch event for the Evently platform.",
      description: "A seeded sample event for local setup validation.",
      startAt: new Date("2026-09-15T10:00:00.000Z"),
      endAt: new Date("2026-09-15T13:00:00.000Z"),
      featured: true,
      status: EventStatus.PUBLISHED,
      categoryId: category.id,
      venueId: venue.id,
      organizerId: admin.id
    },
    create: {
      title: "Evently Launch Meetup",
      slug: "evently-launch-meetup",
      summary: "Launch event for the Evently platform.",
      description: "A seeded sample event for local setup validation.",
      startAt: new Date("2026-09-15T10:00:00.000Z"),
      endAt: new Date("2026-09-15T13:00:00.000Z"),
      featured: true,
      status: EventStatus.PUBLISHED,
      categoryId: category.id,
      venueId: venue.id,
      organizerId: admin.id
    },
    include: {
      ticketTypes: true
    }
  });

  const generalAdmission = await prisma.ticketType.upsert({
    where: {
      eventId_name: {
        eventId: event.id,
        name: "General Admission"
      }
    },
    update: {
      price: 25,
      quantity: 200,
      soldCount: 0,
      salesStartAt: new Date("2026-08-01T00:00:00.000Z"),
      salesEndAt: new Date("2026-09-14T23:59:59.000Z"),
      perUserLimit: 4
    },
    create: {
      eventId: event.id,
      name: "General Admission",
      price: 25,
      quantity: 200,
      soldCount: 0,
      salesStartAt: new Date("2026-08-01T00:00:00.000Z"),
      salesEndAt: new Date("2026-09-14T23:59:59.000Z"),
      perUserLimit: 4
    }
  });

  const attendee = await prisma.user.upsert({
    where: { email: "attendee@evently.local" },
    update: {},
    create: {
      email: "attendee@evently.local",
      fullName: "Sample Attendee",
      passwordHash: await bcrypt.hash("Attendee123!", 10),
      role: Role.ATTENDEE
    }
  });

  const existingBooking = await prisma.booking.findFirst({
    where: {
      userId: attendee.id,
      eventId: event.id
    }
  });

  if (!existingBooking) {
    await prisma.booking.create({
      data: {
        userId: attendee.id,
        eventId: event.id,
        bookingStatus: BookingStatus.CONFIRMED,
        paymentStatus: PaymentStatus.PAID,
        totalAmount: 25,
        items: {
          create: [
            {
              ticketTypeId: generalAdmission.id,
              quantity: 1,
              unitPrice: 25
            }
          ]
        }
      }
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
