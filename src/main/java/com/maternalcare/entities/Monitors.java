package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "monitors")
@Data
@NoArgsConstructor
public class Monitors {

    @EmbeddedId
    private MonitorsId id;

    @ManyToOne
    @MapsId("eld")
    @JoinColumn(name = "eld")
    private MidWife midWife;

    @ManyToOne
    @MapsId("motherId")
    @JoinColumn(name = "motherId")
    private Mother mother;
}