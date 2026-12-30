package com.nuvio.app.features.player

import androidx.compose.foundation.LocalIndication
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.Remove
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDirection
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.nuvio.app.core.ui.nuvio
import nuvio.composeapp.generated.resources.Res
import nuvio.composeapp.generated.resources.compose_player_auto_sync
import nuvio.composeapp.generated.resources.compose_player_capture_line
import nuvio.composeapp.generated.resources.compose_player_loading_lines
import nuvio.composeapp.generated.resources.compose_player_no_subtitle_lines_found
import nuvio.composeapp.generated.resources.compose_player_reload
import nuvio.composeapp.generated.resources.compose_player_reset
import nuvio.composeapp.generated.resources.compose_player_select_addon_subtitle_first
import nuvio.composeapp.generated.resources.compose_player_show_less
import nuvio.composeapp.generated.resources.compose_player_show_more
import nuvio.composeapp.generated.resources.compose_player_style
import nuvio.composeapp.generated.resources.compose_player_subtitle_delay
import nuvio.composeapp.generated.resources.compose_player_undo
import nuvio.composeapp.generated.resources.subtitle_reset_appearance
import org.jetbrains.compose.resources.stringResource
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive

private const val STEPPER_HOLD_START_MS = 500L
private const val STEPPER_HOLD_REPEAT_MS = 100L

@Composable
fun SubtitleStylePanel(
    style: SubtitleStyleState,
    subtitleDelayMs: Int,
    selectedAddonSubtitle: AddonSubtitle?,
    subtitleAutoSyncState: SubtitleAutoSyncUiState,
    isCompact: Boolean,
    showHeader: Boolean = true,
    onStyleChanged: (SubtitleStyleState) -> Unit,
    onSubtitleDelayChanged: (Int) -> Unit,
    onSubtitleDelayReset: () -> Unit,
    subtitleDelayCanUndo: Boolean = false,
    onSubtitleDelayUndo: () -> Unit = {},
    onAutoSyncCapture: () -> Unit,
    onAutoSyncCueSelected: (SubtitleSyncCue) -> Unit,
    onAutoSyncReload: () -> Unit,
    supportsAssStyleCustomization: Boolean = false,
) {
    val sectionGap = if (isCompact) 12.dp else 16.dp

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(sectionGap),
    ) {
        if (showHeader) {
            Text(
                text = stringResource(Res.string.compose_player_style),
                color = Color.White,
                style = MaterialTheme.typography.titleMedium,
            )
        }

        SubtitleStyleSection(title = stringResource(Res.string.compose_player_subtitle_delay)) {
            val decreaseDelay = {
                onSubtitleDelayChanged(
                    (subtitleDelayMs - SUBTITLE_DELAY_STEP_MS).coerceAtLeast(SUBTITLE_DELAY_MIN_MS),
                )
            }
            val increaseDelay = {
                onSubtitleDelayChanged(
                    (subtitleDelayMs + SUBTITLE_DELAY_STEP_MS).coerceAtMost(SUBTITLE_DELAY_MAX_MS),
                )
            }
            SubtitleStyleStepper(
                value = formatSubtitleDelay(subtitleDelayMs),
                editValue = formatSubtitleDelayInput(subtitleDelayMs),
                onValueCommitted = { text ->
                    parseSubtitleDelayInput(text)?.let(onSubtitleDelayChanged)
                },
                onDecrease = decreaseDelay,
                onIncrease = increaseDelay,
                // Hold-to-repeat: quick fine tuning without repeated taps.
                onDecreaseHold = { decreaseDelay() },
                onIncreaseHold = { increaseDelay() },
            )
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                SubtitleTextAction(
                    label = stringResource(Res.string.compose_player_reset),
                    onClick = onSubtitleDelayReset,
                )
                SubtitleTextAction(
                    label = stringResource(Res.string.compose_player_undo),
                    enabled = subtitleDelayCanUndo,
                    onClick = onSubtitleDelayUndo,
                )
            }
        }

        SubtitleAppearanceControls(
            style = style,
            spacing = sectionGap,
            supportsAssStyleCustomization = supportsAssStyleCustomization,
            onStyleChanged = onStyleChanged,
        )

        SubtitleAutoSyncSection(
            selectedAddonSubtitle = selectedAddonSubtitle,
            state = subtitleAutoSyncState,
            onCapture = onAutoSyncCapture,
            onCueSelected = onAutoSyncCueSelected,
            onReload = onAutoSyncReload,
        )

        Text(
            text = stringResource(Res.string.subtitle_reset_appearance),
            modifier = Modifier.clip(RoundedCornerShape(12.dp))
                .clickable { onStyleChanged(style.resetAppearance()) }
                .padding(horizontal = 12.dp, vertical = 10.dp),
            color = Color.White,
            style = MaterialTheme.typography.bodyMedium,
        )
    }
}

@Composable
internal fun SubtitleStyleSection(
    title: String,
    content: @Composable ColumnScope.() -> Unit,
) {
    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        Text(
            text = title,
            color = Color.White,
            style = MaterialTheme.typography.bodyMedium,
        )
        content()
    }
}

/**
 * [onDecreaseHold] and [onIncreaseHold], when set, repeat while the button is held and get how
 * long it has been held; releasing after a repeat does not add a tap.
 */
@Composable
internal fun SubtitleStyleStepper(
    value: String,
    onDecrease: () -> Unit,
    onIncrease: () -> Unit,
    valueWidth: Dp = 84.dp,
    enabled: Boolean = true,
    onDecreaseHold: ((heldMs: Long) -> Unit)? = null,
    onIncreaseHold: ((heldMs: Long) -> Unit)? = null,
    editValue: String = value,
    onValueCommitted: ((String) -> Unit)? = null,
) {
    Row(
        modifier = Modifier.alpha(if (enabled) 1f else 0.42f),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        SubtitleStepperButton(
            icon = Icons.Rounded.Remove,
            onClick = onDecrease,
            enabled = enabled,
            onHold = onDecreaseHold,
        )
        if (onValueCommitted != null) {
            EditableStepperValue(
                value = value,
                editValue = editValue,
                valueWidth = valueWidth,
                enabled = enabled,
                onValueCommitted = onValueCommitted,
            )
        } else {
            Box(
                modifier = Modifier
                    .widthIn(min = valueWidth)
                    .clip(RoundedCornerShape(12.dp))
                    .background(Color.White.copy(alpha = 0.06f))
                    .padding(horizontal = 12.dp, vertical = 10.dp),
                contentAlignment = Alignment.Center,
            ) {
                Text(
                    text = value,
                    color = Color.White,
                    style = MaterialTheme.typography.bodyMedium,
                )
            }
        }
        SubtitleStepperButton(
            icon = Icons.Rounded.Add,
            onClick = onIncrease,
            enabled = enabled,
            onHold = onIncreaseHold,
        )
    }
}

/**
 * Stepper value the user can tap to type an exact number instead of pressing the buttons many
 * times. It shows [value] when idle; while focused it edits [editValue] and commits on blur or
 * IME Done. Invalid text simply reverts.
 */
@Composable
private fun EditableStepperValue(
    value: String,
    editValue: String,
    valueWidth: Dp,
    enabled: Boolean,
    onValueCommitted: (String) -> Unit,
) {
    val tokens = MaterialTheme.nuvio
    val focusManager = LocalFocusManager.current
    var fieldValue by remember { mutableStateOf(TextFieldValue(value)) }
    var focused by remember { mutableStateOf(false) }

    LaunchedEffect(value, focused) {
        if (!focused && fieldValue.text != value) {
            fieldValue = TextFieldValue(value)
        }
    }

    BasicTextField(
        value = fieldValue,
        onValueChange = { candidate ->
            if (focused) fieldValue = candidate
        },
        modifier = Modifier
            .widthIn(min = valueWidth)
            .clip(RoundedCornerShape(12.dp))
            .background(Color.White.copy(alpha = if (focused) 0.12f else 0.06f))
            .onFocusChanged { state ->
                if (state.isFocused && !focused) {
                    focused = true
                    fieldValue = TextFieldValue(
                        text = editValue,
                        selection = TextRange(0, editValue.length),
                    )
                } else if (!state.isFocused && focused) {
                    focused = false
                    val draft = fieldValue.text
                    fieldValue = TextFieldValue(value)
                    onValueCommitted(draft)
                }
            }
            .padding(horizontal = 12.dp, vertical = 10.dp),
        enabled = enabled,
        singleLine = true,
        textStyle = MaterialTheme.typography.bodyMedium.copy(
            color = Color.White,
            textAlign = TextAlign.Center,
        ),
        cursorBrush = SolidColor(tokens.colors.accent),
        keyboardOptions = KeyboardOptions(
            keyboardType = KeyboardType.Decimal,
            imeAction = ImeAction.Done,
        ),
        keyboardActions = KeyboardActions(onDone = { focusManager.clearFocus() }),
    )
}

@Composable
private fun SubtitleStepperButton(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    onClick: () -> Unit,
    enabled: Boolean,
    onHold: ((heldMs: Long) -> Unit)? = null,
) {
    val interactionSource = remember { MutableInteractionSource() }
    // True while a hold is repeating, so the release that ends it is not also counted as a tap.
    // The click runs before the release recomposes and cancels the hold, which clears it.
    val holdRepeated = remember { BooleanArray(1) }
    if (onHold != null) {
        val isPressed by interactionSource.collectIsPressedAsState()
        val latestOnHold by rememberUpdatedState(onHold)
        LaunchedEffect(isPressed, enabled) {
            if (!isPressed || !enabled) return@LaunchedEffect
            try {
                delay(STEPPER_HOLD_START_MS)
                var heldMs = STEPPER_HOLD_START_MS
                while (isActive) {
                    holdRepeated[0] = true
                    latestOnHold(heldMs)
                    delay(STEPPER_HOLD_REPEAT_MS)
                    heldMs += STEPPER_HOLD_REPEAT_MS
                }
            } finally {
                holdRepeated[0] = false
            }
        }
    }

    Box(
        modifier = Modifier
            .size(40.dp)
            .clip(RoundedCornerShape(12.dp))
            .background(Color.White.copy(alpha = 0.08f))
            .clickable(
                interactionSource = interactionSource,
                indication = LocalIndication.current,
                enabled = enabled,
            ) {
                if (holdRepeated[0]) holdRepeated[0] = false else onClick()
            },
        contentAlignment = Alignment.Center,
    ) {
        Icon(
            imageVector = icon,
            contentDescription = null,
            tint = Color.White,
            modifier = Modifier.size(20.dp),
        )
    }
}

@Composable
private fun SubtitleAutoSyncSection(
    selectedAddonSubtitle: AddonSubtitle?,
    state: SubtitleAutoSyncUiState,
    onCapture: () -> Unit,
    onCueSelected: (SubtitleSyncCue) -> Unit,
    onReload: () -> Unit,
) {
    val tokens = MaterialTheme.nuvio
    val capturedPositionMs = state.capturedPositionMs
    // A new capture starts collapsed; the user can expand it to scroll through more lines.
    var expanded by remember(capturedPositionMs) { mutableStateOf(false) }
    val allCues = nearestSubtitleSyncCues(state, limit = SUBTITLE_AUTO_SYNC_EXPANDED_CUES)
    val visibleCues = if (expanded) allCues else allCues.take(SUBTITLE_AUTO_SYNC_VISIBLE_CUES)
    val cueScrollState = rememberScrollState()

    SubtitleStyleSection(title = stringResource(Res.string.compose_player_auto_sync)) {
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            SubtitleTextAction(
                label = stringResource(Res.string.compose_player_reload),
                enabled = selectedAddonSubtitle != null,
                onClick = onReload,
            )
            SubtitleTextAction(
                label = stringResource(Res.string.compose_player_capture_line),
                enabled = selectedAddonSubtitle != null,
                onClick = onCapture,
            )
        }

        when {
            selectedAddonSubtitle == null -> {
                SubtitleHelperText(stringResource(Res.string.compose_player_select_addon_subtitle_first))
            }

            state.isLoading -> {
                SubtitleHelperText(stringResource(Res.string.compose_player_loading_lines))
            }

            state.errorMessage != null -> {
                Text(
                    text = state.errorMessage,
                    color = tokens.colors.danger,
                    style = MaterialTheme.typography.bodySmall,
                )
            }

            capturedPositionMs != null && allCues.isEmpty() -> {
                SubtitleHelperText(stringResource(Res.string.compose_player_no_subtitle_lines_found))
            }
        }

        if (visibleCues.isNotEmpty()) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .then(
                        if (expanded && allCues.size > SUBTITLE_AUTO_SYNC_VISIBLE_CUES) {
                            Modifier.heightIn(max = 360.dp).verticalScroll(cueScrollState)
                        } else {
                            Modifier
                        },
                    ),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                visibleCues.forEach { cue ->
                    val isOnScreen = capturedPositionMs != null &&
                        cue.startTimeMs <= capturedPositionMs && capturedPositionMs <= cue.endTimeMs
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(8.dp))
                            .background(
                                if (isOnScreen) tokens.colors.accent.copy(alpha = 0.18f)
                                else Color.White.copy(alpha = 0.06f),
                            )
                            .clickable { onCueSelected(cue) }
                            .padding(horizontal = 10.dp, vertical = 8.dp),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalAlignment = Alignment.Top,
                    ) {
                        Text(
                            text = formatCueTimestamp(cue.startTimeMs),
                            color = tokens.colors.accent,
                            style = MaterialTheme.typography.labelSmall,
                            fontWeight = FontWeight.SemiBold,
                        )
                        Text(
                            text = cue.text,
                            modifier = Modifier.weight(1f),
                            color = Color.White,
                            style = MaterialTheme.typography.bodySmall.copy(textDirection = TextDirection.ContentOrLtr),
                            maxLines = 2,
                            overflow = TextOverflow.Ellipsis,
                        )
                        if (capturedPositionMs != null) {
                            Text(
                                text = formatSubtitleDelay(subtitleAutoSyncCueDelayMs(capturedPositionMs, cue)),
                                color = Color.White.copy(alpha = 0.72f),
                                style = MaterialTheme.typography.labelSmall,
                            )
                        }
                    }
                }
            }
        }

        if (allCues.size > SUBTITLE_AUTO_SYNC_VISIBLE_CUES) {
            SubtitleTextAction(
                label = stringResource(
                    if (expanded) Res.string.compose_player_show_less else Res.string.compose_player_show_more,
                ),
                onClick = { expanded = !expanded },
            )
        }
    }
}

@Composable
internal fun SubtitleTextAction(
    label: String,
    onClick: () -> Unit,
    enabled: Boolean = true,
) {
    val tokens = MaterialTheme.nuvio

    Box(
        modifier = Modifier
            .alpha(if (enabled) 1f else tokens.opacity.disabled)
            .clip(RoundedCornerShape(12.dp))
            .background(Color.White.copy(alpha = 0.08f))
            .clickable(enabled = enabled, onClick = onClick)
            .padding(horizontal = 12.dp, vertical = 10.dp),
    ) {
        Text(
            text = label,
            color = Color.White,
            style = MaterialTheme.typography.labelLarge,
        )
    }
}

@Composable
private fun SubtitleHelperText(text: String) {
    Text(
        text = text,
        color = Color.White.copy(alpha = 0.7f),
        style = MaterialTheme.typography.bodySmall,
    )
}

private fun formatCueTimestamp(timeMs: Long): String {
    val totalSeconds = (timeMs / 1000L).coerceAtLeast(0L)
    val minutes = totalSeconds / 60L
    val seconds = totalSeconds % 60L
    return "$minutes:${seconds.toString().padStart(2, '0')}"
}

internal val SubtitleOutlineColorSwatches = listOf(
    Color.Black,
    Color.White,
    Color(0xFF00E5FF),
    Color(0xFFFF5C5C),
)
