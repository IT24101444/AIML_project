package com.maternalcare.entities;

import jakarta.persistence.Embeddable;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.io.Serializable;

@Embeddable
@Data
@NoArgsConstructor
public class MonitorsId implements Serializable {
    private Integer eld;
    private Integer motherId;
}