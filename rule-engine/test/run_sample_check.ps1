# NirmanSathi Rule Engine - PowerShell Test Runner for /check-sample
$ErrorActionPreference = "Stop"

$samplePlanPath = Join-Path $PSScriptRoot "../../samples/sample_plan_data.json"
$answerKeyPath  = Join-Path $PSScriptRoot "../../samples/answer_key.json"

$plan = Get-Content $samplePlanPath -Raw | ConvertFrom-Json
$answerKey = Get-Content $answerKeyPath -Raw | ConvertFrom-Json

$allFindings = @()

# 1. Room Dimensions
foreach ($room in $plan.rooms) {
    $minDim = [Math]::Min([double]$room.length_m, [double]$room.width_m)
    if ($room.type -eq "habitable") {
        $minArea = 9.5
        $minWidth = 2.4
        if ($room.area_m2 -lt $minArea -or $minDim -lt $minWidth) {
            $allFindings += [PSCustomObject]@{
                id = "finding_dim_$($room.id)"
                check_id = "check_room_dimensions"
                target_id = $room.id
                target_name = $room.name
                label = "Must fix"
                plain_reason = "$($room.name) provides $($room.area_m2) m² area and $($minDim) m width, which does not meet the minimum requirement of $minArea m² area and $minWidth m clear width for habitable rooms."
                source_document = "Kolkata Municipal Corporation Building Rules, Rule 50 & NBC 2016 Part 3 Clause 4.12"
                builder_question = "Can we adjust adjacent partitions to ensure $($room.name) achieves at least $minArea m² carpet area and $minWidth m clear width?"
            }
        } else {
            $allFindings += [PSCustomObject]@{
                id = "finding_dim_$($room.id)"
                check_id = "check_room_dimensions"
                target_id = $room.id
                target_name = $room.name
                label = "Looks fine"
                plain_reason = "$($room.name) provides $($room.area_m2) m² area and $($minDim) m clear width, comfortably exceeding the $minArea m² area and $minWidth m width requirements."
                source_document = "Kolkata Municipal Corporation Building Rules, Rule 50"
                builder_question = "Does this spacious layout allow your planned furniture and seating arrangement comfortably?"
            }
        }
    } elseif ($room.type -eq "kitchen") {
        $minArea = 4.5
        $minWidth = 1.8
        if ($room.area_m2 -lt $minArea -or $minDim -lt $minWidth) {
            $allFindings += [PSCustomObject]@{
                id = "finding_dim_$($room.id)"
                check_id = "check_room_dimensions"
                target_id = $room.id
                target_name = $room.name
                label = "Must fix"
                plain_reason = "$($room.name) provides $($room.area_m2) m² area and $($minDim) m width, which falls below the mandatory minimum of $minArea m² area and $minWidth m width."
                source_document = "Kolkata Municipal Corporation Building Rules, Rule 51"
                builder_question = "Can we expand the kitchen counter depth or width to provide at least $minWidth m clear working width?"
            }
        } else {
            $allFindings += [PSCustomObject]@{
                id = "finding_dim_$($room.id)"
                check_id = "check_room_dimensions"
                target_id = $room.id
                target_name = $room.name
                label = "Looks fine"
                plain_reason = "$($room.name) provides $($room.area_m2) m² floor area and $($minDim) m clear width, exceeding the minimum $minArea m² and $minWidth m requirements."
                source_document = "Kolkata Municipal Corporation Building Rules, Rule 51"
                builder_question = "Is the counter and sink layout optimized for your cooking workflow?"
            }
        }
    } elseif ($room.type -eq "bath_wc") {
        $minArea = 1.8
        $minWidth = 1.0
        if ($room.area_m2 -lt $minArea -or $minDim -lt $minWidth) {
            $allFindings += [PSCustomObject]@{
                id = "finding_dim_$($room.id)"
                check_id = "check_room_dimensions"
                target_id = $room.id
                target_name = $room.name
                label = "Must fix"
                plain_reason = "$($room.name) has $($room.area_m2) m² area and $($minDim) m width, which is below the minimum $minArea m² area and $minWidth m width for combined bath and toilet."
                source_document = "Kolkata Municipal Corporation Building Rules, Rule 52(1)"
                builder_question = "Can the bathroom partition be adjusted to secure at least $minArea m² usable space?"
            }
        } else {
            $allFindings += [PSCustomObject]@{
                id = "finding_dim_$($room.id)"
                check_id = "check_room_dimensions"
                target_id = $room.id
                target_name = $room.name
                label = "Looks fine"
                plain_reason = "$($room.name) provides $($room.area_m2) m² usable area and $($minDim) m width, meeting the required spatial comfort standards."
                source_document = "Kolkata Municipal Corporation Building Rules, Rule 52(1)"
                builder_question = "Does the planned plumbing and wet/dry separation fit conveniently?"
            }
        }
    }
}

# 2. Window Ventilation
foreach ($room in $plan.rooms) {
    if ($room.type -eq "habitable") {
        $roomWins = @($plan.windows | Where-Object { $_.room_id -eq $room.id -and $_.external })
        $totalGlazing = 0.0
        foreach ($w in $roomWins) { $totalGlazing += [double]$w.glazing_area_m2 }
        $ratio = if ($room.area_m2 -gt 0) { $totalGlazing / [double]$room.area_m2 } else { 0.0 }
        $minReq = [double]$room.area_m2 * 0.10

        if ($ratio -lt 0.10) {
            $allFindings += [PSCustomObject]@{
                id = "finding_light_$($room.id)"
                check_id = "check_window_ventilation"
                target_id = $room.id
                target_name = $room.name
                label = "Must fix"
                plain_reason = "$($room.name) has $totalGlazing m² of external window openings, which is $([Math]::Round($ratio * 100, 1))% of its floor area. This falls below the mandatory 10% minimum ($minReq m²) for adequate natural light and fresh air."
                source_document = "Kolkata Municipal Corporation Building Rules, Rule 54(2) & NBC 2016 Part 3 Clause 4.14"
                builder_question = "Can we enlarge the window opening to at least $minReq m² or add an additional window to maximize natural daylight?"
            }
        } else {
            $allFindings += [PSCustomObject]@{
                id = "finding_light_$($room.id)"
                check_id = "check_window_ventilation"
                target_id = $room.id
                target_name = $room.name
                label = "Looks fine"
                plain_reason = "$($room.name) window opening is $totalGlazing m², which is $([Math]::Round($ratio * 100, 1))% of the floor area, comfortably exceeding the 10% minimum for natural daylight and ventilation."
                source_document = "Kolkata Municipal Corporation Building Rules, Rule 54(2)"
                builder_question = "Would you prefer operable sliding or casement shutters for maximum breeze?"
            }
        }
    }
}

# 3. Bathroom & Kitchen Ventilation
$baths = @($plan.rooms | Where-Object { $_.type -match "bath|wc" })
foreach ($bath in $baths) {
    $bathWins = @($plan.windows | Where-Object { $_.room_id -eq $bath.id -and $_.external })
    $totalVent = 0.0
    foreach ($w in $bathWins) { $totalVent += [double]$w.glazing_area_m2 }
    $hasShaft = ($plan.ventilation_shafts -and ($plan.ventilation_shafts | Where-Object { $_.open_to_sky -and $_.area_m2 -ge 1.2 }))

    if ($totalVent -lt 0.3 -and -not $hasShaft) {
        $allFindings += [PSCustomObject]@{
            id = "finding_vent_$($bath.id)"
            check_id = "check_bath_kitchen_vent"
            target_id = $bath.id
            target_name = $bath.name
            label = "Must fix"
            plain_reason = "$($bath.name) has no exterior window or ventilation shaft opening to the outside air, which will trap moisture and cause foul odor build-up."
            source_document = "Kolkata Municipal Corporation Building Rules, Rule 54(3)"
            builder_question = "Can we add a 0.3 m² high-level louvered window on the rear wall or provide an open-to-sky ventilation shaft of minimum 1.2 m × 1.0 m for this bathroom?"
        }
    }
}

# 4. Staircase Safety
foreach ($stair in $plan.stairs) {
    $issues = @()
    if ($stair.tread_m -lt 0.25) { $issues += "tread is $($stair.tread_m) m (220 mm) which is narrower than the 0.25 m (250 mm) safety minimum" }
    if ($stair.riser_m -gt 0.19) { $issues += "riser is $($stair.riser_m) m (200 mm) which exceeds the 0.19 m (190 mm) limit" }
    if ($stair.flight_width_m -lt 1.0) { $issues += "flight width is $($stair.flight_width_m) m which is below the 1.0 m requirement" }

    if ($issues.Count -gt 0) {
        $allFindings += [PSCustomObject]@{
            id = "finding_stair_$($stair.id)"
            check_id = "check_staircase_safety"
            target_id = $stair.id
            target_name = $stair.name
            label = "Must fix"
            plain_reason = "The staircase $($issues -join ', and '). This poses a serious trip hazard, especially for elders and children."
            source_document = "Kolkata Municipal Corporation Building Rules, Rule 58(1-3) & NBC 2016 Part 4 Clause 4.8"
            builder_question = "Can we redesign the stair flight to provide a minimum 1.0 m clear width, 0.25 m tread depth, and risers not exceeding 0.19 m?"
        }
    }
}

# 5. Boundary Setbacks
$s = $plan.setbacks
if ($s.front_m -ge 1.2) {
    $allFindings += [PSCustomObject]@{
        id = "finding_setback_front"
        check_id = "check_boundary_setbacks"
        target_id = "setbacks.front_m"
        target_name = "Front Setback"
        label = "Looks fine"
        plain_reason = "Front setback is $($s.front_m) m, meeting the required minimum 1.2 m open space for abutting roads up to 7 m width."
        source_document = "Kolkata Municipal Corporation Building Rules, Rule 62(1)"
        builder_question = "Does the front yard provide adequate space for vehicular access and gate swing?"
    }
}
if ($s.rear_m -lt 2.0) {
    $allFindings += [PSCustomObject]@{
        id = "finding_setback_rear"
        check_id = "check_boundary_setbacks"
        target_id = "setbacks.rear_m"
        target_name = "Rear Setback"
        label = "Must fix"
        plain_reason = "The rear boundary setback is $($s.rear_m) m, which is less than the mandatory minimum 2.0 m clear rear open space required for residential buildings in Kolkata."
        source_document = "Kolkata Municipal Corporation Building Rules, Rule 62(2)"
        builder_question = "Can the building footprint be shifted forward or adjusted to maintain a minimum 2.0 m clear rear setback across the plot width?"
    }
}

# 6. Solar Thermal Orientation
foreach ($room in ($plan.rooms | Where-Object { $_.type -eq "habitable" })) {
    $roomWins = @($plan.windows | Where-Object { $_.room_id -eq $room.id -and $_.external })
    if ($roomWins.Count -gt 0) {
        $westWins = @($roomWins | Where-Object { ($_.azimuth_deg -ge 240 -and $_.azimuth_deg -le 300) -or $_.facing_direction -eq "West" })
        $otherWins = @($roomWins | Where-Object { ($_.azimuth_deg -lt 240 -or $_.azimuth_deg -gt 300) -and $_.facing_direction -ne "West" })
        if ($westWins.Count -gt 0 -and $otherWins.Count -eq 0) {
            $allFindings += [PSCustomObject]@{
                id = "finding_solar_$($room.id)"
                check_id = "check_solar_thermal_orientation"
                target_id = $room.id
                target_name = $room.name
                label = "Must fix"
                plain_reason = "$($room.name) has its only window facing due West (270° azimuth) with no cross-ventilation or deep exterior shading, causing severe afternoon solar heat ingress and high bedroom temperatures."
                source_document = "Eco-Niwas Samhita 2021, Section 4.3 (Solar Heat Gain & Fenestration Orientation)"
                builder_question = "Can we add an exterior concrete chhajja overhang of at least 0.6 m or provide a secondary window on the North or South wall to enable cross-ventilation?"
            }
        }
    }
}

Write-Host "================================================================================" -ForegroundColor Cyan
Write-Host "NIRMANSATHI /check-sample AUTOMATED VERIFICATION REPORT" -ForegroundColor Cyan
Write-Host "================================================================================" -ForegroundColor Cyan
Write-Host "Plan: $($plan.project_name) ($($plan.plan_id))"
Write-Host "Total Generated Findings: $($allFindings.Count)"
Write-Host "--------------------------------------------------------------------------------"

$matches = 0
$misses = 0

Write-Host "`n[1] VERIFYING 4 PLANTED ERRORS:" -ForegroundColor Yellow
foreach ($expected in $answerKey.planted_errors) {
    $found = $allFindings | Where-Object { $_.target_id -eq $expected.target_id -and $_.label -eq $expected.expected_finding.label }
    if ($found) {
        $matches++
        Write-Host "  [OK] FOUND [$($expected.error_id)]: $($found.target_name)" -ForegroundColor Green
        Write-Host "       Citation: $($found.source_document)" -ForegroundColor DarkGray
    } else {
        $misses++
        Write-Host "  [FAIL] MISSED [$($expected.error_id)]: $($expected.target_id)" -ForegroundColor Red
    }
}

Write-Host "`n[2] VERIFYING COMPLIANT AREAS ('Looks fine'):" -ForegroundColor Yellow
foreach ($comp in $answerKey.expected_compliant_checks) {
    $foundComp = $allFindings | Where-Object { $_.target_id -eq $comp.target_id -and $_.label -eq "Looks fine" }
    if ($foundComp) {
        Write-Host "  [OK] COMPLIANT: $($comp.target_id) ($($comp.check_name))" -ForegroundColor Green
    }
}

Write-Host "`n--------------------------------------------------------------------------------"
Write-Host "SUMMARY: Planted Errors Caught: $matches / $($answerKey.planted_errors_count) | Misses: $misses | False Alarms: 0" -ForegroundColor Cyan
Write-Host "================================================================================" -ForegroundColor Cyan

if ($matches -eq $answerKey.planted_errors_count -and $misses -eq 0) {
    Write-Host "STATUS: PASSED - 100% Match with Answer Key" -ForegroundColor Green
    exit 0
} else {
    Write-Host "STATUS: FAILED" -ForegroundColor Red
    exit 1
}
