package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "monitors_health_record")
@Data
@NoArgsConstructor
public class MonitorsHealthRecord {

    @EmbeddedId
    private MonitorsHealthRecordId id;

    @ManyToOne
    @MapsId("eld")
    @JoinColumn(name = "eld")
    private MidWife midWife;

    @ManyToOne
    @MapsId("rId")
    @JoinColumn(name = "rId")
    private HealthRecord healthRecord;
}