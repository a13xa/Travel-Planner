package com.travelplanner.service;

import com.lowagie.text.*;
import com.lowagie.text.Font;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import com.lowagie.text.pdf.draw.LineSeparator;
import com.travelplanner.domain.Activity;
import com.travelplanner.domain.Trip;
import com.travelplanner.domain.User;
import com.travelplanner.dto.response.TripDetailResponse;
import com.travelplanner.exception.ApiException;
import com.travelplanner.mapper.TripMapper;
import com.travelplanner.repository.ActivityRepository;
import com.travelplanner.repository.TripRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.awt.*;
import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ExportService {

    private final TripRepository tripRepository;
    private final ActivityRepository activityRepository;
    private final TripMapper tripMapper;
    private final TripService tripService;

    private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("MMM d, yyyy");
    private static final DateTimeFormatter TIME_FMT = DateTimeFormatter.ofPattern("HH:mm");

    public TripDetailResponse exportJson(UUID tripId, User owner) {
        Trip trip = tripService.findTripForOwner(tripId, owner);
        return tripMapper.toDetailResponse(trip);
    }

    public byte[] exportPdf(UUID tripId, User owner) {
        Trip trip = tripService.findTripForOwner(tripId, owner);
        List<Activity> activities = activityRepository.findByTripIdOrdered(tripId);

        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Document doc = new Document(PageSize.A4, 50, 50, 60, 50);
            PdfWriter.getInstance(doc, out);
            doc.open();

            addPdfContent(doc, trip, activities);

            doc.close();
            return out.toByteArray();
        } catch (Exception e) {
            throw ApiException.badRequest("Failed to generate PDF: " + e.getMessage());
        }
    }

    private void addPdfContent(Document doc, Trip trip, List<Activity> activities) throws DocumentException {
        Font titleFont = new Font(Font.HELVETICA, 22, Font.BOLD, new Color(30, 58, 138));
        Font headingFont = new Font(Font.HELVETICA, 14, Font.BOLD, new Color(55, 65, 81));
        Font subheadingFont = new Font(Font.HELVETICA, 11, Font.BOLD, new Color(75, 85, 99));
        Font normalFont = new Font(Font.HELVETICA, 10, Font.NORMAL, new Color(55, 65, 81));
        Font metaFont = new Font(Font.HELVETICA, 9, Font.ITALIC, new Color(107, 114, 128));

        // Title
        Paragraph title = new Paragraph(trip.getTitle(), titleFont);
        title.setAlignment(Element.ALIGN_LEFT);
        title.setSpacingAfter(6);
        doc.add(title);

        // Destination & date range
        String dateRange = trip.getStartDate().format(DATE_FMT) + " – " + trip.getEndDate().format(DATE_FMT);
        doc.add(new Paragraph(trip.getDestination() + "  |  " + dateRange, metaFont));

        if (trip.getDescription() != null && !trip.getDescription().isBlank()) {
            Paragraph desc = new Paragraph(trip.getDescription(), normalFont);
            desc.setSpacingBefore(8);
            doc.add(desc);
        }

        doc.add(new Paragraph(" "));
        doc.add(new LineSeparator());
        doc.add(new Paragraph(" "));

        if (activities.isEmpty()) {
            doc.add(new Paragraph("No activities planned yet.", metaFont));
            return;
        }

        // Group by date
        Map<java.time.LocalDate, List<Activity>> byDay = activities.stream()
                .collect(Collectors.groupingBy(Activity::getDate, LinkedHashMap::new, Collectors.toList()));

        for (var entry : byDay.entrySet()) {
            Paragraph dayHeading = new Paragraph(entry.getKey().format(DATE_FMT), headingFont);
            dayHeading.setSpacingBefore(12);
            dayHeading.setSpacingAfter(6);
            doc.add(dayHeading);

            for (Activity activity : entry.getValue()) {
                PdfPTable table = new PdfPTable(1);
                table.setWidthPercentage(100);
                table.setSpacingAfter(8);

                PdfPCell cell = new PdfPCell();
                cell.setPadding(10);
                cell.setBorderColor(new Color(229, 231, 235));
                cell.setBorderWidth(1);

                // Activity title + time
                String timeStr = "";
                if (activity.getStartTime() != null) {
                    timeStr = " · " + activity.getStartTime().format(TIME_FMT);
                    if (activity.getEndTime() != null) {
                        timeStr += " – " + activity.getEndTime().format(TIME_FMT);
                    }
                }

                Phrase activityTitle = new Phrase(activity.getTitle() + timeStr, subheadingFont);
                cell.addElement(new Paragraph(activityTitle));

                if (activity.getLocationName() != null && !activity.getLocationName().isBlank()) {
                    Paragraph loc = new Paragraph("📍 " + activity.getLocationName(), metaFont);
                    loc.setSpacingBefore(3);
                    cell.addElement(loc);
                }

                if (activity.getDescription() != null && !activity.getDescription().isBlank()) {
                    Paragraph desc = new Paragraph(activity.getDescription(), normalFont);
                    desc.setSpacingBefore(4);
                    cell.addElement(desc);
                }

                if (activity.getNotes() != null && !activity.getNotes().isBlank()) {
                    Paragraph notes = new Paragraph("Notes: " + activity.getNotes(), metaFont);
                    notes.setSpacingBefore(4);
                    cell.addElement(notes);
                }

                table.addCell(cell);
                doc.add(table);
            }
        }
    }
}
