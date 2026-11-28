import {
  FORM_STAGE_VIEW_BOX,
  type ArchetypeVariantParams,
  type BodyMuscleZoneId,
  type ExerciseSvgScene,
  type JointPose,
  type MovementArchetypeId,
  type Point2D,
  type SvgPathElementSpec,
} from '../types';
import {
  buildAbductorAdductorRig,
  buildBarbellRig,
  buildBenchRig,
  buildCableTowerRig,
  buildCalfRaiseRig,
  buildCycleBikeRig,
  buildDipBarsRig,
  buildDumbbellRig,
  buildErgStationRig,
  buildFloorMatRig,
  buildHackSquatRig,
  buildHipThrustBenchRig,
  buildHyperextensionRig,
  buildKneeMachineRig,
  buildLatPulldownRig,
  buildLegPress45Rig,
  buildPreacherPadRig,
  buildPullupFrameRig,
  buildReverseHyperRig,
  buildSeatedMachineRig,
  buildSmithRig,
  buildSquatRackRig,
  buildStageGridLines,
  buildTrajectoryArrow,
  buildTreadmillRig,
  type EquipmentElement,
} from './equipmentRigs';
import {
  interpolatePose,
  renderBodyMuscleGlows,
  renderVolumetricMannequin,
} from './mannequin';

export interface BuildExerciseSceneInput {
  archetype: MovementArchetypeId;
  params?: ArchetypeVariantParams;
  phase: number;
  primaryZones: readonly BodyMuscleZoneId[];
  secondaryZones: readonly BodyMuscleZoneId[];
}

interface ArchetypeBlueprint {
  start: JointPose;
  end: JointPose;
  buildEquipment: (
    pose: JointPose,
    start: JointPose,
    end: JointPose,
    params: ArchetypeVariantParams,
  ) => {
    back: EquipmentElement[];
    front: EquipmentElement[];
    trajectory: SvgPathElementSpec[];
  };
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function pt(x: number, y: number): Point2D {
  return { x, y };
}

function buildHorizontalPress(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.implement === 'machine') {
    const start: JointPose = {
      head: pt(106, 70),
      neck: pt(104, 82),
      ribcage: pt(104, 106),
      shoulder: pt(104, 96),
      elbow: pt(92, 108),
      wrist: pt(116, 104),
      hip: pt(106, 138),
      knee: pt(142, 140),
      ankle: pt(146, 184),
      toe: pt(158, 186),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(132, 100),
      wrist: pt(160, 98),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildSeatedMachineRig({
          variant: 'chest_press',
          wrist: pose.wrist,
        });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-chest-press',
            pt(s.wrist.x, s.wrist.y - 12),
            pt(e.wrist.x, e.wrist.y - 12),
          ),
        };
      },
    };
  }

  const isFloor = params.variant === 'floor';
  const angleDeg = isFloor ? 0 : (params.benchAngleDeg ?? 0);
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const hip = isFloor ? pt(124, 180) : pt(124, 142);

  const ribcage = pt(hip.x - cos * 30, hip.y - sin * 30 - 4);
  const shoulder = pt(hip.x - cos * 38, hip.y - sin * 38 - 6);
  const neck = pt(hip.x - cos * 46, hip.y - sin * 46 - 5);
  const head = pt(hip.x - cos * 58, hip.y - sin * 58 - 6);

  const knee = isFloor ? pt(154, 152) : pt(158, 146);
  const ankle = isFloor ? pt(166, 186) : pt(160, 186);
  const toe = pt(ankle.x + 12, 188);

  const start: JointPose = {
    head,
    neck,
    ribcage,
    shoulder,
    elbow: pt(shoulder.x + 2, isFloor ? 182 : shoulder.y + 18),
    wrist: pt(shoulder.x + 6, shoulder.y - 14),
    hip,
    knee,
    ankle,
    toe,
  };
  const end: JointPose = {
    ...start,
    elbow: pt(shoulder.x + 4, shoulder.y - 24),
    wrist: pt(shoulder.x + 6, shoulder.y - 48),
  };

  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => {
      const back: EquipmentElement[] = isFloor
        ? buildFloorMatRig(42, 188)
        : buildBenchRig({
            angleDeg,
            centerX: 112,
            seatY: 146,
            facingRight: true,
          });
      let front: EquipmentElement[] = [];

      if (p.implement === 'smith') {
        const smith = buildSmithRig(pose.wrist, shoulder.x + 6);
        back.push(...smith.back);
        front = smith.front;
      } else if (p.implement === 'dumbbell') {
        front = buildDumbbellRig(pose.wrist, 'press-db', 0);
      } else {
        front = buildBarbellRig(pose.wrist, { plateRadius: 11, sideView: true });
      }

      return {
        back,
        front,
        trajectory: buildTrajectoryArrow(
          'traj-hpress',
          pt(s.wrist.x + 16, s.wrist.y),
          pt(e.wrist.x + 16, e.wrist.y),
        ),
      };
    },
  };
}

function buildPushUp(params: ArchetypeVariantParams): ArchetypeBlueprint {
  if (params.variant === 'pike' || params.variant === 'handstand') {
    const start: JointPose = {
      head: pt(148, 134),
      neck: pt(144, 124),
      ribcage: pt(134, 112),
      shoulder: pt(140, 118),
      elbow: pt(146, 152),
      wrist: pt(154, 186),
      hip: pt(116, 86),
      knee: pt(88, 134),
      ankle: pt(64, 186),
      toe: pt(74, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(152, 166),
      neck: pt(148, 156),
      ribcage: pt(136, 140),
      shoulder: pt(142, 144),
      elbow: pt(132, 166),
      hip: pt(118, 108),
      knee: pt(90, 146),
    };
    return {
      start,
      end,
      buildEquipment: (_p, s, e) => ({
        back: buildFloorMatRig(46, 184),
        front: [],
        trajectory: buildTrajectoryArrow(
          'traj-pike',
          pt(s.shoulder.x + 22, s.shoulder.y),
          pt(e.shoulder.x + 22, e.shoulder.y),
        ),
      }),
    };
  }

  const isDecline = params.variant === 'decline';
  const isIncline = params.variant === 'incline';
  const footY = isDecline ? 148 : 186;
  const handY = isIncline ? 146 : 186;

  const start: JointPose = {
    head: pt(178, isIncline ? 120 : 158),
    neck: pt(168, isIncline ? 124 : 162),
    ribcage: pt(150, isIncline ? 128 : 164),
    shoulder: pt(156, isIncline ? 130 : 164),
    elbow: pt(142, isIncline ? 122 : 146),
    wrist: pt(158, handY),
    hip: pt(116, isDecline ? 156 : isIncline ? 148 : 170),
    knee: pt(86, isDecline ? 154 : isIncline ? 166 : 176),
    ankle: pt(58, footY),
    toe: pt(62, footY + 3),
  };
  const end: JointPose = {
    ...start,
    head: pt(176, isIncline ? 92 : 120),
    neck: pt(166, isIncline ? 96 : 124),
    ribcage: pt(148, isIncline ? 104 : 130),
    shoulder: pt(154, isIncline ? 106 : 128),
    elbow: pt(156, isIncline ? 126 : 158),
    hip: pt(116, isDecline ? 126 : isIncline ? 130 : 148),
    knee: pt(86, isDecline ? 136 : isIncline ? 156 : 166),
  };

  return {
    start,
    end,
    buildEquipment: (_p, s, e) => {
      const back: EquipmentElement[] = buildFloorMatRig(42, 188);
      if (isDecline) {
        back.push(
          ...buildBenchRig({ angleDeg: 0, centerX: 60, seatY: 150 }),
        );
      } else if (isIncline) {
        back.push(
          ...buildBenchRig({ angleDeg: 0, centerX: 162, seatY: 150 }),
        );
      }
      return {
        back,
        front: [],
        trajectory: buildTrajectoryArrow(
          'traj-pushup',
          pt(s.ribcage.x, s.ribcage.y - 16),
          pt(e.ribcage.x, e.ribcage.y - 16),
        ),
      };
    },
  };
}

function buildChestFly(params: ArchetypeVariantParams): ArchetypeBlueprint {
  if (params.implement === 'machine') {
    const start: JointPose = {
      head: pt(110, 68),
      neck: pt(108, 80),
      ribcage: pt(108, 106),
      shoulder: pt(106, 94),
      elbow: pt(80, 98),
      wrist: pt(76, 84),
      hip: pt(108, 138),
      knee: pt(144, 140),
      ankle: pt(146, 184),
      toe: pt(158, 186),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(132, 98),
      wrist: pt(154, 92),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildSeatedMachineRig({
          variant: 'pec_deck',
          wrist: pose.wrist,
        });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-pecdeck',
            pt(s.wrist.x, s.wrist.y - 10),
            pt(e.wrist.x, e.wrist.y - 10),
            pt(116, 68),
          ),
        };
      },
    };
  }

  if (params.implement === 'cable') {
    const start: JointPose = {
      head: pt(124, 58),
      neck: pt(120, 70),
      ribcage: pt(116, 94),
      shoulder: pt(114, 84),
      elbow: pt(88, 92),
      wrist: pt(74, 88),
      farShoulder: pt(122, 84),
      farElbow: pt(98, 94),
      farWrist: pt(84, 92),
      hip: pt(112, 126),
      knee: pt(132, 154),
      ankle: pt(134, 186),
      toe: pt(146, 188),
      farHip: pt(108, 126),
      farKnee: pt(100, 156),
      farAnkle: pt(92, 186),
      farToe: pt(104, 188),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(136, 102),
      wrist: pt(156, 104),
      farElbow: pt(140, 100),
      farWrist: pt(158, 102),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e, p) => {
        const cable = buildCableTowerRig({
          towerX: 46,
          origin: p.cableOrigin ?? 'mid',
          attachTarget: pose.wrist,
          attachment: 'handle',
        });
        return {
          back: cable.back,
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-cable-fly',
            pt(s.wrist.x, s.wrist.y - 10),
            pt(e.wrist.x, e.wrist.y - 10),
            pt(118, 74),
          ),
        };
      },
    };
  }

  // Dumbbell fly on bench
  const angleDeg = params.benchAngleDeg ?? 0;
  const rad = (angleDeg * Math.PI) / 180;
  const hip = pt(124, 142);
  const ribcage = pt(hip.x - Math.cos(rad) * 30, hip.y - Math.sin(rad) * 30 - 4);
  const shoulder = pt(hip.x - Math.cos(rad) * 38, hip.y - Math.sin(rad) * 38 - 6);
  const start: JointPose = {
    head: pt(hip.x - Math.cos(rad) * 58, hip.y - Math.sin(rad) * 58 - 6),
    neck: pt(hip.x - Math.cos(rad) * 46, hip.y - Math.sin(rad) * 46 - 5),
    ribcage,
    shoulder,
    elbow: pt(shoulder.x + 2, shoulder.y + 16),
    wrist: pt(shoulder.x + 8, shoulder.y + 24),
    hip,
    knee: pt(158, 146),
    ankle: pt(160, 186),
    toe: pt(172, 188),
  };
  const end: JointPose = {
    ...start,
    elbow: pt(shoulder.x + 4, shoulder.y - 22),
    wrist: pt(shoulder.x + 6, shoulder.y - 46),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => ({
      back: buildBenchRig({ angleDeg, centerX: 112, seatY: 146 }),
      front: buildDumbbellRig(pose.wrist, 'fly-db', 0),
      trajectory: buildTrajectoryArrow(
        'traj-db-fly',
        pt(s.wrist.x + 14, s.wrist.y),
        pt(e.wrist.x + 14, e.wrist.y),
        pt(s.wrist.x + 36, s.wrist.y - 32),
      ),
    }),
  };
}

function buildDipPattern(params: ArchetypeVariantParams): ArchetypeBlueprint {
  if (params.variant === 'bench_dip') {
    const start: JointPose = {
      head: pt(114, 102),
      neck: pt(112, 114),
      ribcage: pt(110, 134),
      shoulder: pt(106, 126),
      elbow: pt(88, 134),
      wrist: pt(86, 148),
      hip: pt(116, 158),
      knee: pt(146, 168),
      ankle: pt(172, 184),
      toe: pt(176, 174),
    };
    const end: JointPose = {
      ...start,
      head: pt(114, 78),
      neck: pt(112, 90),
      ribcage: pt(110, 110),
      shoulder: pt(106, 102),
      elbow: pt(96, 124),
      hip: pt(116, 138),
      knee: pt(146, 162),
    };
    return {
      start,
      end,
      buildEquipment: (_p, s, e) => ({
        back: buildBenchRig({ angleDeg: 0, centerX: 72, seatY: 148 }),
        front: [],
        trajectory: buildTrajectoryArrow(
          'traj-bdip',
          pt(s.hip.x, s.hip.y + 14),
          pt(e.hip.x, e.hip.y + 14),
        ),
      }),
    };
  }

  const start: JointPose = {
    head: pt(128, 104),
    neck: pt(124, 114),
    ribcage: pt(118, 134),
    shoulder: pt(122, 128),
    elbow: pt(100, 114),
    wrist: pt(118, 116),
    hip: pt(114, 164),
    knee: pt(112, 182),
    ankle: pt(94, 186),
    toe: pt(90, 190),
  };
  const end: JointPose = {
    ...start,
    head: pt(124, 66),
    neck: pt(120, 76),
    ribcage: pt(118, 96),
    shoulder: pt(120, 90),
    elbow: pt(118, 104),
    hip: pt(116, 132),
    knee: pt(116, 160),
    ankle: pt(112, 184),
    toe: pt(122, 186),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => {
      const rig = buildDipBarsRig(pose.wrist);
      return {
        back: rig.back,
        front: rig.front,
        trajectory: buildTrajectoryArrow(
          'traj-dip',
          pt(s.shoulder.x + 24, s.shoulder.y),
          pt(e.shoulder.x + 24, e.shoulder.y),
        ),
      };
    },
  };
}

function buildPullover(params: ArchetypeVariantParams): ArchetypeBlueprint {
  if (params.implement === 'cable') {
    const start: JointPose = {
      head: pt(106, 66),
      neck: pt(100, 76),
      ribcage: pt(96, 98),
      shoulder: pt(98, 86),
      elbow: pt(132, 74),
      wrist: pt(164, 60),
      hip: pt(82, 126),
      knee: pt(92, 156),
      ankle: pt(90, 186),
      toe: pt(102, 188),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(102, 112),
      wrist: pt(104, 136),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const cable = buildCableTowerRig({
          towerX: 188,
          origin: 'high',
          attachTarget: pose.wrist,
          attachment: 'bar',
        });
        return {
          back: cable.back,
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-straight-arm',
            s.wrist,
            e.wrist,
            pt(154, 114),
          ),
        };
      },
    };
  }

  const start: JointPose = {
    head: pt(76, 134),
    neck: pt(86, 136),
    ribcage: pt(104, 136),
    shoulder: pt(94, 134),
    elbow: pt(66, 130),
    wrist: pt(42, 138),
    hip: pt(134, 138),
    knee: pt(162, 146),
    ankle: pt(164, 186),
    toe: pt(176, 188),
  };
  const end: JointPose = {
    ...start,
    elbow: pt(98, 108),
    wrist: pt(102, 86),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => ({
      back: buildBenchRig({ angleDeg: 0, centerX: 112, seatY: 146 }),
      front: buildDumbbellRig(pose.wrist, 'pullover-db', 90),
      trajectory: buildTrajectoryArrow(
        'traj-pullover',
        pt(s.wrist.x, s.wrist.y - 14),
        pt(e.wrist.x, e.wrist.y - 12),
        pt(56, 86),
      ),
    }),
  };
}

function buildVerticalPress(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.implement === 'machine') {
    const start: JointPose = {
      head: pt(108, 68),
      neck: pt(106, 80),
      ribcage: pt(106, 106),
      shoulder: pt(106, 94),
      elbow: pt(114, 114),
      wrist: pt(122, 92),
      hip: pt(106, 138),
      knee: pt(142, 140),
      ankle: pt(146, 184),
      toe: pt(158, 186),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(114, 68),
      wrist: pt(120, 42),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildSeatedMachineRig({
          variant: 'shoulder_press',
          wrist: pose.wrist,
        });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-mach-ohp',
            pt(s.wrist.x + 14, s.wrist.y),
            pt(e.wrist.x + 14, e.wrist.y),
          ),
        };
      },
    };
  }

  const seated = params.stance === 'seated' || (params.benchAngleDeg ?? 0) >= 60;
  const hip = seated ? pt(118, 140) : pt(116, 128);
  const start: JointPose = {
    head: pt(118, seated ? 72 : 58),
    neck: pt(116, seated ? 84 : 70),
    ribcage: pt(116, seated ? 108 : 96),
    shoulder: pt(116, seated ? 96 : 84),
    elbow: pt(124, seated ? 114 : 104),
    wrist: pt(124, seated ? 88 : 78),
    hip,
    knee: seated ? pt(150, 144) : pt(120, 156),
    ankle: seated ? pt(152, 186) : pt(116, 186),
    toe: seated ? pt(164, 188) : pt(128, 188),
  };
  const end: JointPose = {
    ...start,
    elbow: pt(118, seated ? 66 : 56),
    wrist: pt(118, seated ? 40 : 32),
  };

  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => {
      const back: EquipmentElement[] = seated
        ? buildBenchRig({ angleDeg: 75, centerX: 112, seatY: 146 })
        : [];
      let front: EquipmentElement[] = [];
      if (p.implement === 'smith') {
        const smith = buildSmithRig(pose.wrist, 118);
        back.push(...smith.back);
        front = smith.front;
      } else if (p.implement === 'dumbbell') {
        front = buildDumbbellRig(pose.wrist, 'ohp-db', 0);
      } else {
        front = buildBarbellRig(pose.wrist, { plateRadius: 10, sideView: true });
      }
      return {
        back,
        front,
        trajectory: buildTrajectoryArrow(
          'traj-vpress',
          pt(s.wrist.x + 16, s.wrist.y),
          pt(e.wrist.x + 16, e.wrist.y),
        ),
      };
    },
  };
}

function buildShoulderRaiseUpright(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'front_raise') {
    const start: JointPose = {
      head: pt(112, 58),
      neck: pt(110, 70),
      ribcage: pt(110, 96),
      shoulder: pt(110, 84),
      elbow: pt(116, 110),
      wrist: pt(120, 134),
      hip: pt(110, 128),
      knee: pt(114, 156),
      ankle: pt(110, 186),
      toe: pt(122, 188),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(138, 84),
      wrist: pt(164, 82),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e, p) => {
        if (p.implement === 'cable') {
          const cable = buildCableTowerRig({
            towerX: 54,
            origin: 'low',
            attachTarget: pose.wrist,
          });
          return {
            back: cable.back,
            front: cable.front,
            trajectory: buildTrajectoryArrow(
              'traj-front-raise',
              pt(s.wrist.x + 8, s.wrist.y),
              pt(e.wrist.x + 8, e.wrist.y),
              pt(158, 122),
            ),
          };
        }
        return {
          back: [],
          front: buildDumbbellRig(pose.wrist, 'fraise-db', 0),
          trajectory: buildTrajectoryArrow(
            'traj-front-raise',
            pt(s.wrist.x + 10, s.wrist.y),
            pt(e.wrist.x + 8, e.wrist.y),
            pt(158, 122),
          ),
        };
      },
    };
  }

  if (params.variant === 'upright_row') {
    const start: JointPose = {
      head: pt(120, 56),
      neck: pt(120, 68),
      ribcage: pt(120, 94),
      shoulder: pt(134, 84),
      farShoulder: pt(106, 84),
      elbow: pt(140, 110),
      farElbow: pt(100, 110),
      wrist: pt(132, 134),
      farWrist: pt(108, 134),
      hip: pt(120, 126),
      knee: pt(130, 156),
      farHip: pt(112, 126),
      farKnee: pt(110, 156),
      ankle: pt(132, 186),
      farAnkle: pt(108, 186),
      toe: pt(136, 189),
      farToe: pt(104, 189),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(156, 76),
      farElbow: pt(84, 76),
      wrist: pt(132, 92),
      farWrist: pt(108, 92),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => ({
        back: [],
        front: buildBarbellRig(
          pt((pose.wrist.x + (pose.farWrist?.x ?? pose.wrist.x)) / 2, pose.wrist.y),
          { plateRadius: 9, sideView: false },
        ),
        trajectory: [
          ...buildTrajectoryArrow(
            'traj-upright-l',
            pt(s.elbow.x + 10, s.elbow.y),
            pt(e.elbow.x + 10, e.elbow.y),
          ),
        ],
      }),
    };
  }

  // Default: Lateral raise (front-3/4 view so abduction arc pops!)
  const start: JointPose = {
    head: pt(120, 56),
    neck: pt(120, 68),
    ribcage: pt(120, 94),
    shoulder: pt(134, 84),
    farShoulder: pt(106, 84),
    elbow: pt(140, 112),
    farElbow: pt(100, 112),
    wrist: pt(140, 138),
    farWrist: pt(100, 138),
    hip: pt(120, 126),
    knee: pt(128, 156),
    farHip: pt(112, 126),
    farKnee: pt(112, 156),
    ankle: pt(130, 186),
    farAnkle: pt(110, 186),
    toe: pt(134, 189),
    farToe: pt(106, 189),
  };
  const end: JointPose = {
    ...start,
    elbow: pt(160, 86),
    farElbow: pt(80, 86),
    wrist: pt(182, 84),
    farWrist: pt(58, 84),
  };

  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => {
      if (p.implement === 'cable') {
        const cable = buildCableTowerRig({
          towerX: 46,
          origin: 'low',
          attachTarget: pose.wrist,
        });
        return {
          back: cable.back,
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-lat-r',
            pt(s.wrist.x + 8, s.wrist.y),
            pt(e.wrist.x + 4, e.wrist.y - 6),
            pt(178, 122),
          ),
        };
      }
      return {
        back: pose.farWrist
          ? buildDumbbellRig(pose.farWrist, 'lat-db-far', 0)
          : [],
        front: buildDumbbellRig(pose.wrist, 'lat-db-near', 0),
        trajectory: [
          ...buildTrajectoryArrow(
            'traj-lat-r',
            pt(s.wrist.x + 10, s.wrist.y),
            pt(e.wrist.x + 4, e.wrist.y - 8),
            pt(178, 122),
          ),
          ...buildTrajectoryArrow(
            'traj-lat-l',
            pt((s.farWrist?.x ?? 100) - 10, s.farWrist?.y ?? 138),
            pt((e.farWrist?.x ?? 58) - 4, (e.farWrist?.y ?? 84) - 8),
            pt(62, 122),
          ),
        ],
      };
    },
  };
}

function buildTricepPushdownKickback(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'kickback') {
    const start: JointPose = {
      head: pt(154, 96),
      neck: pt(144, 100),
      ribcage: pt(124, 108),
      shoulder: pt(126, 108),
      elbow: pt(100, 114),
      wrist: pt(102, 142),
      hip: pt(92, 126),
      knee: pt(104, 156),
      ankle: pt(98, 186),
      toe: pt(110, 188),
    };
    const end: JointPose = {
      ...start,
      wrist: pt(70, 114),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => ({
        back: [],
        front: buildDumbbellRig(pose.wrist, 'kickback-db', 0),
        trajectory: buildTrajectoryArrow(
          'traj-kickback',
          pt(s.wrist.x, s.wrist.y + 8),
          pt(e.wrist.x, e.wrist.y + 8),
          pt(80, 142),
        ),
      }),
    };
  }

  // Cable pushdown
  const start: JointPose = {
    head: pt(116, 56),
    neck: pt(112, 68),
    ribcage: pt(112, 94),
    shoulder: pt(112, 84),
    elbow: pt(118, 112),
    wrist: pt(138, 92),
    hip: pt(108, 126),
    knee: pt(114, 156),
    ankle: pt(110, 186),
    toe: pt(122, 188),
  };
  const end: JointPose = {
    ...start,
    wrist: pt(122, 140),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => {
      const cable = buildCableTowerRig({
        towerX: 182,
        origin: 'high',
        attachTarget: pose.wrist,
        attachment: p.grip === 'rope' ? 'rope' : 'bar',
      });
      return {
        back: cable.back,
        front: cable.front,
        trajectory: buildTrajectoryArrow(
          'traj-pushdown',
          pt(s.wrist.x + 10, s.wrist.y),
          pt(e.wrist.x + 12, e.wrist.y),
          pt(146, 118),
        ),
      };
    },
  };
}

function buildTricepOverheadSkull(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.stance === 'supine' || params.variant === 'skullcrusher') {
    const start: JointPose = {
      head: pt(76, 134),
      neck: pt(86, 136),
      ribcage: pt(104, 136),
      shoulder: pt(96, 134),
      elbow: pt(92, 104),
      wrist: pt(68, 122),
      hip: pt(134, 138),
      knee: pt(162, 146),
      ankle: pt(164, 186),
      toe: pt(176, 188),
    };
    const end: JointPose = {
      ...start,
      wrist: pt(94, 74),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e, p) => ({
        back: buildBenchRig({ angleDeg: 0, centerX: 112, seatY: 146 }),
        front: buildBarbellRig(pose.wrist, {
          ezBar: p.implement === 'ez_bar',
          plateRadius: 9,
          sideView: true,
        }),
        trajectory: buildTrajectoryArrow(
          'traj-skull',
          pt(s.wrist.x - 10, s.wrist.y),
          pt(e.wrist.x - 10, e.wrist.y),
          pt(64, 86),
        ),
      }),
    };
  }

  // Overhead tricep extension
  const start: JointPose = {
    head: pt(120, 62),
    neck: pt(118, 72),
    ribcage: pt(118, 98),
    shoulder: pt(116, 86),
    elbow: pt(118, 54),
    wrist: pt(94, 68),
    hip: pt(116, 128),
    knee: pt(120, 156),
    ankle: pt(116, 186),
    toe: pt(128, 188),
  };
  const end: JointPose = {
    ...start,
    wrist: pt(118, 26),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => {
      if (p.implement === 'cable') {
        const cable = buildCableTowerRig({
          towerX: 54,
          origin: p.cableOrigin ?? 'low',
          attachTarget: pose.wrist,
          attachment: p.grip === 'rope' ? 'rope' : 'handle',
        });
        return {
          back: cable.back,
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-oh-ext',
            pt(s.wrist.x, s.wrist.y - 12),
            pt(e.wrist.x + 12, e.wrist.y),
            pt(94, 34),
          ),
        };
      }
      return {
        back: [],
        front: buildDumbbellRig(pose.wrist, 'oh-tri-db', 90),
        trajectory: buildTrajectoryArrow(
          'traj-oh-ext',
          pt(s.wrist.x - 8, s.wrist.y - 8),
          pt(e.wrist.x + 12, e.wrist.y),
          pt(94, 32),
        ),
      };
    },
  };
}

function buildVerticalPull(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (
    params.implement === 'cable' ||
    params.implement === 'machine' ||
    params.stance === 'seated'
  ) {
    const start: JointPose = {
      head: pt(114, 72),
      neck: pt(114, 84),
      ribcage: pt(114, 108),
      shoulder: pt(116, 96),
      elbow: pt(120, 68),
      wrist: pt(126, 42),
      hip: pt(116, 140),
      knee: pt(142, 142),
      ankle: pt(144, 186),
      toe: pt(156, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(110, 74),
      ribcage: pt(112, 108),
      elbow: pt(112, 122),
      wrist: pt(122, 92),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildLatPulldownRig({
          wrist: pose.wrist,
          seatY: 146,
          centerX: 116,
        });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-latpull',
            pt(s.wrist.x + 16, s.wrist.y),
            pt(e.wrist.x + 16, e.wrist.y),
          ),
        };
      },
    };
  }

  // Pull-up / Chin-up
  const start: JointPose = {
    head: pt(120, 60),
    neck: pt(120, 70),
    ribcage: pt(120, 92),
    shoulder: pt(120, 78),
    elbow: pt(120, 52),
    wrist: pt(120, 26),
    hip: pt(118, 122),
    knee: pt(118, 152),
    ankle: pt(112, 182),
    toe: pt(122, 186),
  };
  const end: JointPose = {
    ...start,
    head: pt(120, 24),
    neck: pt(120, 34),
    ribcage: pt(120, 58),
    shoulder: pt(120, 46),
    elbow: pt(104, 62),
    hip: pt(118, 88),
    knee: pt(118, 118),
    ankle: pt(112, 148),
    toe: pt(122, 152),
  };
  return {
    start,
    end,
    buildEquipment: (_p, s, e) => {
      const rig = buildPullupFrameRig(pt(120, 26));
      return {
        back: rig.back,
        front: rig.front,
        trajectory: buildTrajectoryArrow(
          'traj-pullup',
          pt(s.ribcage.x + 26, s.ribcage.y),
          pt(e.ribcage.x + 26, e.ribcage.y),
        ),
      };
    },
  };
}

function buildHorizontalRow(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.implement === 'cable') {
    const start: JointPose = {
      head: pt(112, 78),
      neck: pt(108, 88),
      ribcage: pt(104, 112),
      shoulder: pt(106, 100),
      elbow: pt(126, 112),
      wrist: pt(150, 120),
      hip: pt(92, 146),
      knee: pt(130, 154),
      ankle: pt(164, 166),
      toe: pt(168, 154),
    };
    const end: JointPose = {
      ...start,
      head: pt(98, 76),
      neck: pt(96, 86),
      ribcage: pt(96, 112),
      shoulder: pt(96, 100),
      elbow: pt(72, 124),
      wrist: pt(104, 128),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const cable = buildCableTowerRig({
          towerX: 190,
          origin: 'mid',
          attachTarget: pose.wrist,
          attachment: 'handle',
        });
        return {
          back: [
            ...buildBenchRig({ angleDeg: 0, centerX: 98, seatY: 152 }),
            ...cable.back,
          ],
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-cable-row',
            pt(s.wrist.x, s.wrist.y - 14),
            pt(e.wrist.x, e.wrist.y - 14),
          ),
        };
      },
    };
  }

  if (params.implement === 'machine' || params.variant === 'chest_supported') {
    const start: JointPose = {
      head: pt(116, 70),
      neck: pt(114, 82),
      ribcage: pt(112, 106),
      shoulder: pt(112, 94),
      elbow: pt(134, 102),
      wrist: pt(158, 100),
      hip: pt(106, 138),
      knee: pt(140, 144),
      ankle: pt(142, 186),
      toe: pt(154, 188),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(82, 106),
      wrist: pt(114, 106),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildSeatedMachineRig({
          variant: 'row',
          wrist: pose.wrist,
          chestPadX: 122,
        });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-mach-row',
            pt(s.wrist.x, s.wrist.y - 14),
            pt(e.wrist.x, e.wrist.y - 14),
          ),
        };
      },
    };
  }

  if (params.variant === 'inverted') {
    const start: JointPose = {
      head: pt(104, 134),
      neck: pt(112, 138),
      ribcage: pt(124, 146),
      shoulder: pt(120, 140),
      elbow: pt(120, 118),
      wrist: pt(120, 96),
      hip: pt(148, 160),
      knee: pt(172, 172),
      ankle: pt(194, 186),
      toe: pt(198, 176),
    };
    const end: JointPose = {
      ...start,
      head: pt(100, 94),
      neck: pt(108, 100),
      ribcage: pt(122, 110),
      shoulder: pt(118, 104),
      elbow: pt(108, 124),
      hip: pt(148, 136),
      knee: pt(172, 160),
    };
    return {
      start,
      end,
      buildEquipment: (_p, s, e) => {
        const rig = buildPullupFrameRig(pt(120, 96));
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-inv-row',
            pt(s.ribcage.x - 16, s.ribcage.y),
            pt(e.ribcage.x - 16, e.ribcage.y),
          ),
        };
      },
    };
  }

  // Bent-over barbell / DB row
  const start: JointPose = {
    head: pt(154, 92),
    neck: pt(144, 96),
    ribcage: pt(124, 104),
    shoulder: pt(128, 102),
    elbow: pt(128, 126),
    wrist: pt(130, 150),
    hip: pt(92, 122),
    knee: pt(106, 154),
    ankle: pt(100, 186),
    toe: pt(112, 188),
  };
  const end: JointPose = {
    ...start,
    elbow: pt(94, 96),
    wrist: pt(112, 118),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => ({
      back: [],
      front:
        p.implement === 'dumbbell'
          ? buildDumbbellRig(pose.wrist, 'row-db', 0)
          : buildBarbellRig(pose.wrist, { plateRadius: 11, sideView: true }),
      trajectory: buildTrajectoryArrow(
        'traj-bent-row',
        pt(s.wrist.x + 14, s.wrist.y),
        pt(e.wrist.x + 14, e.wrist.y),
      ),
    }),
  };
}

function buildRearDeltIsolation(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.implement === 'machine') {
    const start: JointPose = {
      head: pt(118, 68),
      neck: pt(118, 80),
      ribcage: pt(116, 106),
      shoulder: pt(116, 94),
      elbow: pt(138, 94),
      wrist: pt(160, 92),
      hip: pt(112, 138),
      knee: pt(144, 142),
      ankle: pt(146, 186),
      toe: pt(158, 188),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(88, 96),
      wrist: pt(72, 92),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildSeatedMachineRig({
          variant: 'pec_deck',
          wrist: pose.wrist,
        });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-rev-pec',
            pt(s.wrist.x, s.wrist.y - 12),
            pt(e.wrist.x, e.wrist.y - 12),
            pt(116, 66),
          ),
        };
      },
    };
  }

  if (params.implement === 'dumbbell' || params.variant === 'bent_fly') {
    const start: JointPose = {
      head: pt(154, 96),
      neck: pt(144, 100),
      ribcage: pt(124, 108),
      shoulder: pt(128, 106),
      elbow: pt(128, 128),
      wrist: pt(128, 150),
      hip: pt(92, 124),
      knee: pt(106, 156),
      ankle: pt(100, 186),
      toe: pt(112, 188),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(116, 84),
      wrist: pt(114, 62),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => ({
        back: [],
        front: buildDumbbellRig(pose.wrist, 'reardelt-db', 0),
        trajectory: buildTrajectoryArrow(
          'traj-bent-fly',
          pt(s.wrist.x + 14, s.wrist.y),
          pt(e.wrist.x + 14, e.wrist.y),
          pt(156, 114),
        ),
      }),
    };
  }

  // Face pull
  const start: JointPose = {
    head: pt(114, 58),
    neck: pt(112, 70),
    ribcage: pt(110, 96),
    shoulder: pt(110, 84),
    elbow: pt(134, 78),
    wrist: pt(158, 70),
    hip: pt(106, 128),
    knee: pt(118, 156),
    ankle: pt(112, 186),
    toe: pt(124, 188),
  };
  const end: JointPose = {
    ...start,
    elbow: pt(92, 74),
    wrist: pt(116, 64),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => {
      const cable = buildCableTowerRig({
        towerX: 186,
        origin: 'high',
        attachTarget: pose.wrist,
        attachment: 'rope',
      });
      return {
        back: cable.back,
        front: cable.front,
        trajectory: buildTrajectoryArrow(
          'traj-facepull',
          pt(s.wrist.x, s.wrist.y - 12),
          pt(e.wrist.x, e.wrist.y - 12),
        ),
      };
    },
  };
}

function buildShrugAndCarry(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'carry') {
    const start: JointPose = {
      head: pt(120, 56),
      neck: pt(118, 68),
      ribcage: pt(118, 94),
      shoulder: pt(118, 84),
      elbow: pt(116, 112),
      wrist: pt(116, 136),
      hip: pt(116, 126),
      knee: pt(132, 156),
      ankle: pt(140, 186),
      toe: pt(152, 188),
      farHip: pt(114, 126),
      farKnee: pt(98, 156),
      farAnkle: pt(90, 186),
      farToe: pt(102, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(124, 56),
      neck: pt(122, 68),
      ribcage: pt(122, 94),
      shoulder: pt(122, 84),
      elbow: pt(120, 112),
      wrist: pt(120, 136),
      hip: pt(120, 126),
      knee: pt(106, 156),
      ankle: pt(96, 186),
      toe: pt(108, 188),
      farKnee: pt(138, 156),
      farAnkle: pt(146, 186),
      farToe: pt(158, 188),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => ({
        back: [],
        front: buildDumbbellRig(pose.wrist, 'carry-db', 0),
        trajectory: buildTrajectoryArrow(
          'traj-carry',
          pt(s.head.x - 16, s.head.y),
          pt(e.head.x + 28, e.head.y),
        ),
      }),
    };
  }

  // Shrug
  const start: JointPose = {
    head: pt(118, 56),
    neck: pt(116, 68),
    ribcage: pt(116, 94),
    shoulder: pt(116, 86),
    elbow: pt(118, 112),
    wrist: pt(120, 138),
    hip: pt(114, 126),
    knee: pt(118, 156),
    ankle: pt(114, 186),
    toe: pt(126, 188),
  };
  const end: JointPose = {
    ...start,
    shoulder: pt(116, 73),
    elbow: pt(118, 99),
    wrist: pt(120, 125),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => ({
      back: [],
      front:
        p.implement === 'dumbbell'
          ? buildDumbbellRig(pose.wrist, 'shrug-db', 0)
          : buildBarbellRig(pose.wrist, { plateRadius: 11, sideView: true }),
      trajectory: buildTrajectoryArrow(
        'traj-shrug',
        pt(s.shoulder.x + 18, s.shoulder.y),
        pt(e.shoulder.x + 18, e.shoulder.y - 4),
      ),
    }),
  };
}

function buildBackExtensionHinge(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'reverse_hyper') {
    const start: JointPose = {
      head: pt(62, 92),
      neck: pt(72, 96),
      ribcage: pt(90, 100),
      shoulder: pt(88, 102),
      elbow: pt(82, 124),
      wrist: pt(74, 140),
      hip: pt(126, 102),
      knee: pt(130, 134),
      ankle: pt(128, 166),
      toe: pt(136, 170),
    };
    const end: JointPose = {
      ...start,
      knee: pt(160, 102),
      ankle: pt(192, 100),
      toe: pt(196, 90),
    };
    return {
      start,
      end,
      buildEquipment: (_p, s, e) => ({
        back: buildReverseHyperRig(),
        front: [],
        trajectory: buildTrajectoryArrow(
          'traj-revhyper',
          pt(s.ankle.x + 8, s.ankle.y),
          pt(e.ankle.x, e.ankle.y + 8),
          pt(184, 148),
        ),
      }),
    };
  }

  if (params.variant === 'good_morning') {
    const start: JointPose = {
      head: pt(118, 56),
      neck: pt(116, 68),
      ribcage: pt(116, 94),
      shoulder: pt(114, 82),
      elbow: pt(106, 96),
      wrist: pt(108, 76),
      hip: pt(112, 126),
      knee: pt(116, 156),
      ankle: pt(114, 186),
      toe: pt(126, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(154, 106),
      neck: pt(144, 108),
      ribcage: pt(122, 114),
      shoulder: pt(120, 108),
      elbow: pt(106, 108),
      wrist: pt(114, 102),
      hip: pt(88, 126),
      knee: pt(112, 156),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => ({
        back: [],
        front: buildBarbellRig(pose.wrist, { plateRadius: 11, sideView: true }),
        trajectory: buildTrajectoryArrow(
          'traj-gm',
          pt(s.ribcage.x + 12, s.ribcage.y),
          pt(e.ribcage.x + 12, e.ribcage.y),
          pt(146, 92),
        ),
      }),
    };
  }

  // 45-deg hyperextension
  const start: JointPose = {
    head: pt(160, 166),
    neck: pt(152, 156),
    ribcage: pt(138, 142),
    shoulder: pt(142, 144),
    elbow: pt(154, 152),
    wrist: pt(158, 140),
    hip: pt(112, 130),
    knee: pt(92, 154),
    ankle: pt(72, 178),
    toe: pt(64, 184),
  };
  const end: JointPose = {
    ...start,
    head: pt(164, 86),
    neck: pt(154, 94),
    ribcage: pt(138, 108),
    shoulder: pt(138, 102),
    elbow: pt(146, 114),
    wrist: pt(156, 98),
  };
  return {
    start,
    end,
    buildEquipment: (_p, s, e) => ({
      back: buildHyperextensionRig(pt(108, 136)),
      front: [],
      trajectory: buildTrajectoryArrow(
        'traj-hyper',
        pt(s.head.x + 12, s.head.y),
        pt(e.head.x + 12, e.head.y),
        pt(178, 126),
      ),
    }),
  };
}

function buildElbowCurl(params: ArchetypeVariantParams): ArchetypeBlueprint {
  if (params.variant === 'preacher') {
    const start: JointPose = {
      head: pt(98, 72),
      neck: pt(96, 84),
      ribcage: pt(98, 108),
      shoulder: pt(106, 96),
      elbow: pt(132, 118),
      wrist: pt(154, 136),
      hip: pt(90, 140),
      knee: pt(118, 148),
      ankle: pt(118, 186),
      toe: pt(130, 188),
    };
    const end: JointPose = {
      ...start,
      wrist: pt(124, 88),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e, p) => ({
        back: buildPreacherPadRig(pt(126, 114), true),
        front: buildBarbellRig(pose.wrist, {
          ezBar: p.implement === 'ez_bar',
          plateRadius: 9,
          sideView: true,
        }),
        trajectory: buildTrajectoryArrow(
          'traj-preacher',
          pt(s.wrist.x + 10, s.wrist.y - 6),
          pt(e.wrist.x + 10, e.wrist.y - 4),
          pt(164, 104),
        ),
      }),
    };
  }

  // Standing curl (barbell / DB / cable / hammer)
  const start: JointPose = {
    head: pt(116, 56),
    neck: pt(114, 68),
    ribcage: pt(114, 94),
    shoulder: pt(114, 84),
    elbow: pt(116, 112),
    wrist: pt(122, 140),
    hip: pt(112, 126),
    knee: pt(116, 156),
    ankle: pt(112, 186),
    toe: pt(124, 188),
  };
  const end: JointPose = {
    ...start,
    elbow: pt(118, 112),
    wrist: pt(130, 84),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => {
      if (p.implement === 'cable') {
        const cable = buildCableTowerRig({
          towerX: 182,
          origin: 'low',
          attachTarget: pose.wrist,
          attachment: p.grip === 'rope' ? 'rope' : 'bar',
        });
        return {
          back: cable.back,
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-cable-curl',
            pt(s.wrist.x + 12, s.wrist.y),
            pt(e.wrist.x + 12, e.wrist.y),
            pt(154, 112),
          ),
        };
      }
      return {
        back: [],
        front:
          p.implement === 'dumbbell'
            ? buildDumbbellRig(pose.wrist, 'curl-db', 0)
            : buildBarbellRig(pose.wrist, {
                ezBar: p.implement === 'ez_bar',
                plateRadius: 10,
                sideView: true,
              }),
        trajectory: buildTrajectoryArrow(
          'traj-curl',
          pt(s.wrist.x + 12, s.wrist.y),
          pt(e.wrist.x + 12, e.wrist.y),
          pt(154, 112),
        ),
      };
    },
  };
}

function buildWristIsolation(): ArchetypeBlueprint {
  const start: JointPose = {
    head: pt(92, 68),
    neck: pt(90, 80),
    ribcage: pt(92, 106),
    shoulder: pt(96, 94),
    elbow: pt(116, 128),
    wrist: pt(148, 138),
    hip: pt(88, 138),
    knee: pt(124, 136),
    ankle: pt(126, 186),
    toe: pt(138, 188),
  };
  const end: JointPose = {
    ...start,
    wrist: pt(148, 122),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => ({
      back: buildBenchRig({ angleDeg: 0, centerX: 92, seatY: 146 }),
      front:
        p.implement === 'dumbbell'
          ? buildDumbbellRig(pose.wrist, 'wrist-db', 0)
          : buildBarbellRig(pose.wrist, { plateRadius: 8, sideView: true }),
      trajectory: buildTrajectoryArrow(
        'traj-wrist',
        pt(s.wrist.x + 14, s.wrist.y),
        pt(e.wrist.x + 14, e.wrist.y),
      ),
    }),
  };
}

function buildSquatPattern(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (
    params.implement === 'machine' ||
    params.variant === 'hack' ||
    params.variant === 'pendulum'
  ) {
    const start: JointPose = {
      head: pt(86, 56),
      neck: pt(88, 66),
      ribcage: pt(96, 88),
      shoulder: pt(90, 74),
      elbow: pt(84, 92),
      wrist: pt(92, 74),
      hip: pt(106, 114),
      knee: pt(128, 144),
      ankle: pt(144, 174),
      toe: pt(154, 170),
    };
    const end: JointPose = {
      ...start,
      head: pt(110, 96),
      neck: pt(112, 106),
      ribcage: pt(120, 128),
      shoulder: pt(114, 114),
      elbow: pt(108, 132),
      wrist: pt(116, 114),
      hip: pt(128, 154),
      knee: pt(154, 144),
      ankle: pt(144, 174),
      toe: pt(154, 170),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildHackSquatRig(pose.shoulder);
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-hack',
            pt(s.shoulder.x + 16, s.shoulder.y - 6),
            pt(e.shoulder.x + 16, e.shoulder.y - 6),
          ),
        };
      },
    };
  }

  // Barbell / Goblet / Smith Squat
  const isGoblet = params.implement === 'dumbbell';
  const start: JointPose = {
    head: pt(120, 52),
    neck: pt(118, 64),
    ribcage: pt(118, 90),
    shoulder: pt(116, 78),
    elbow: pt(108, 94),
    wrist: isGoblet ? pt(128, 86) : pt(110, 72),
    hip: pt(114, 122),
    knee: pt(120, 152),
    ankle: pt(116, 186),
    toe: pt(128, 188),
  };
  const end: JointPose = {
    ...start,
    head: pt(128, 86),
    neck: pt(124, 96),
    ribcage: pt(116, 120),
    shoulder: pt(114, 108),
    elbow: pt(106, 124),
    wrist: isGoblet ? pt(130, 118) : pt(108, 102),
    hip: pt(94, 148),
    knee: pt(142, 148),
  };

  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => {
      if (p.implement === 'smith') {
        const smith = buildSmithRig(pose.wrist, 110);
        return {
          back: smith.back,
          front: smith.front,
          trajectory: buildTrajectoryArrow(
            'traj-squat',
            pt(s.hip.x - 16, s.hip.y),
            pt(e.hip.x - 16, e.hip.y),
          ),
        };
      }
      if (isGoblet) {
        return {
          back: [],
          front: buildDumbbellRig(pose.wrist, 'goblet-db', 90),
          trajectory: buildTrajectoryArrow(
            'traj-goblet',
            pt(s.hip.x - 16, s.hip.y),
            pt(e.hip.x - 16, e.hip.y),
          ),
        };
      }
      const rack = buildSquatRackRig(80, pose.wrist);
      return {
        back: rack.back,
        front: rack.front,
        trajectory: buildTrajectoryArrow(
          'traj-squat',
          pt(s.wrist.x - 16, s.wrist.y),
          pt(e.wrist.x - 16, e.wrist.y),
        ),
      };
    },
  };
}

function buildLegPressSled(): ArchetypeBlueprint {
  const start: JointPose = {
    head: pt(52, 96),
    neck: pt(58, 106),
    ribcage: pt(68, 124),
    shoulder: pt(68, 116),
    elbow: pt(76, 134),
    wrist: pt(88, 142),
    hip: pt(84, 144),
    knee: pt(110, 108),
    ankle: pt(134, 102),
    toe: pt(142, 92),
  };
  const end: JointPose = {
    ...start,
    knee: pt(126, 112),
    ankle: pt(168, 76),
    toe: pt(176, 66),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => {
      const rig = buildLegPress45Rig(pose.ankle);
      return {
        back: rig.back,
        front: rig.front,
        trajectory: buildTrajectoryArrow(
          'traj-legpress',
          pt(s.ankle.x + 12, s.ankle.y - 16),
          pt(e.ankle.x + 12, e.ankle.y - 16),
        ),
      };
    },
  };
}

function buildLungeSplitStep(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  const isBulgarian = params.variant === 'bulgarian';
  const isStepUp = params.variant === 'step_up';

  if (isStepUp) {
    const start: JointPose = {
      head: pt(108, 66),
      neck: pt(106, 78),
      ribcage: pt(106, 104),
      shoulder: pt(104, 92),
      elbow: pt(104, 118),
      wrist: pt(106, 140),
      hip: pt(104, 134),
      knee: pt(138, 124),
      ankle: pt(144, 152),
      toe: pt(156, 154),
      farHip: pt(102, 134),
      farKnee: pt(98, 160),
      farAnkle: pt(90, 186),
      farToe: pt(102, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(144, 34),
      neck: pt(142, 44),
      ribcage: pt(142, 70),
      shoulder: pt(142, 58),
      elbow: pt(142, 84),
      wrist: pt(144, 106),
      hip: pt(142, 98),
      knee: pt(146, 126),
      ankle: pt(144, 152),
      toe: pt(156, 154),
      farHip: pt(140, 98),
      farKnee: pt(142, 128),
      farAnkle: pt(138, 152),
      farToe: pt(150, 154),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => ({
        back: buildBenchRig({ angleDeg: 0, centerX: 152, seatY: 154 }),
        front: buildDumbbellRig(pose.wrist, 'stepup-db', 0),
        trajectory: buildTrajectoryArrow(
          'traj-stepup',
          pt(s.hip.x - 16, s.hip.y),
          pt(e.hip.x - 16, e.hip.y),
        ),
      }),
    };
  }

  const start: JointPose = {
    head: pt(116, 54),
    neck: pt(114, 66),
    ribcage: pt(114, 92),
    shoulder: pt(112, 80),
    elbow: pt(112, 106),
    wrist: pt(114, 130),
    hip: pt(112, 120),
    knee: pt(142, 150),
    ankle: pt(146, 186),
    toe: pt(158, 188),
    farHip: pt(110, 120),
    farKnee: pt(90, 150),
    farAnkle: pt(74, isBulgarian ? 148 : 186),
    farToe: pt(68, isBulgarian ? 152 : 188),
  };
  const end: JointPose = {
    ...start,
    head: pt(116, 80),
    neck: pt(114, 92),
    ribcage: pt(114, 118),
    shoulder: pt(112, 106),
    elbow: pt(112, 132),
    wrist: pt(114, 154),
    hip: pt(112, 146),
    knee: pt(148, 152),
    farKnee: pt(94, 182),
    farAnkle: pt(74, isBulgarian ? 148 : 182),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => ({
      back: isBulgarian
        ? buildBenchRig({ angleDeg: 0, centerX: 66, seatY: 150 })
        : [],
      front: buildDumbbellRig(pose.wrist, 'lunge-db', 0),
      trajectory: buildTrajectoryArrow(
        'traj-lunge',
        pt(s.hip.x + 18, s.hip.y),
        pt(e.hip.x + 18, e.hip.y),
      ),
    }),
  };
}

function buildFloorHipHinge(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'kb_swing') {
    const start: JointPose = {
      head: pt(144, 98),
      neck: pt(136, 102),
      ribcage: pt(118, 112),
      shoulder: pt(120, 110),
      elbow: pt(110, 132),
      wrist: pt(98, 150),
      hip: pt(88, 128),
      knee: pt(114, 154),
      ankle: pt(114, 186),
      toe: pt(126, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(118, 56),
      neck: pt(116, 68),
      ribcage: pt(116, 94),
      shoulder: pt(116, 84),
      elbow: pt(142, 86),
      wrist: pt(168, 88),
      hip: pt(116, 124),
      knee: pt(118, 156),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => ({
        back: [],
        front: buildDumbbellRig(pose.wrist, 'kb-swing', 90),
        trajectory: buildTrajectoryArrow(
          'traj-kbswing',
          pt(s.wrist.x + 8, s.wrist.y + 8),
          pt(e.wrist.x, e.wrist.y + 10),
          pt(162, 146),
        ),
      }),
    };
  }

  const isSumo = params.stance === 'wide_sumo';
  const start: JointPose = {
    head: pt(146, 94),
    neck: pt(138, 100),
    ribcage: pt(120, 114),
    shoulder: pt(124, 110),
    elbow: pt(128, 138),
    wrist: pt(130, 168),
    hip: pt(isSumo ? 94 : 88, 134),
    knee: pt(128, 154),
    ankle: pt(120, 186),
    toe: pt(132, 188),
  };
  const end: JointPose = {
    ...start,
    head: pt(118, 54),
    neck: pt(116, 66),
    ribcage: pt(116, 92),
    shoulder: pt(116, 82),
    elbow: pt(120, 108),
    wrist: pt(124, 132),
    hip: pt(114, 122),
    knee: pt(118, 154),
  };

  return {
    start,
    end,
    buildEquipment: (pose, s, e, p) => ({
      back: [],
      front:
        p.implement === 'dumbbell'
          ? buildDumbbellRig(pose.wrist, 'hinge-db', 0)
          : buildBarbellRig(pose.wrist, { plateRadius: 13, sideView: true }),
      trajectory: buildTrajectoryArrow(
        'traj-hinge',
        pt(s.wrist.x + 18, s.wrist.y),
        pt(e.wrist.x + 18, e.wrist.y),
      ),
    }),
  };
}

function buildHipThrustKickback(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.implement === 'cable' || params.variant === 'kickback') {
    const start: JointPose = {
      head: pt(146, 78),
      neck: pt(138, 86),
      ribcage: pt(124, 104),
      shoulder: pt(126, 96),
      elbow: pt(148, 104),
      wrist: pt(170, 110),
      hip: pt(114, 126),
      knee: pt(122, 156),
      ankle: pt(126, 184),
      toe: pt(136, 186),
      farHip: pt(114, 126),
      farKnee: pt(116, 156),
      farAnkle: pt(114, 186),
      farToe: pt(126, 188),
    };
    const end: JointPose = {
      ...start,
      knee: pt(92, 146),
      ankle: pt(68, 162),
      toe: pt(60, 168),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const cable = buildCableTowerRig({
          towerX: 184,
          origin: 'low',
          attachTarget: pose.ankle,
          attachment: 'handle',
        });
        return {
          back: cable.back,
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-kickback-glute',
            pt(s.ankle.x - 10, s.ankle.y - 6),
            pt(e.ankle.x, e.ankle.y + 8),
            pt(84, 184),
          ),
        };
      },
    };
  }

  // Barbell Hip Thrust
  const start: JointPose = {
    head: pt(76, 116),
    neck: pt(82, 124),
    ribcage: pt(94, 138),
    shoulder: pt(90, 134),
    elbow: pt(102, 154),
    wrist: pt(116, 164),
    hip: pt(116, 174),
    knee: pt(148, 148),
    ankle: pt(158, 186),
    toe: pt(170, 188),
  };
  const end: JointPose = {
    ...start,
    head: pt(74, 120),
    neck: pt(82, 126),
    ribcage: pt(98, 132),
    shoulder: pt(90, 130),
    elbow: pt(104, 138),
    wrist: pt(120, 134),
    hip: pt(122, 134),
    knee: pt(154, 136),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => {
      const rig = buildHipThrustBenchRig(pose.hip);
      return {
        back: rig.back,
        front: rig.front,
        trajectory: buildTrajectoryArrow(
          'traj-hipthrust',
          pt(s.hip.x, s.hip.y - 16),
          pt(e.hip.x, e.hip.y - 16),
        ),
      };
    },
  };
}

function buildKneeIsolation(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'nordic') {
    const start: JointPose = {
      head: pt(110, 82),
      neck: pt(108, 94),
      ribcage: pt(108, 120),
      shoulder: pt(108, 108),
      elbow: pt(114, 128),
      wrist: pt(124, 130),
      hip: pt(108, 150),
      knee: pt(108, 184),
      ankle: pt(66, 184),
      toe: pt(62, 190),
    };
    const end: JointPose = {
      ...start,
      head: pt(178, 148),
      neck: pt(168, 152),
      ribcage: pt(148, 162),
      shoulder: pt(154, 156),
      elbow: pt(164, 174),
      wrist: pt(174, 184),
      hip: pt(128, 174),
    };
    return {
      start,
      end,
      buildEquipment: (_p, s, e) => ({
        back: buildFloorMatRig(48, 188),
        front: [],
        trajectory: buildTrajectoryArrow(
          'traj-nordic',
          pt(s.head.x + 14, s.head.y),
          pt(e.head.x + 8, e.head.y - 10),
          pt(164, 98),
        ),
      }),
    };
  }

  if (params.variant === 'lying_curl' || params.stance === 'prone') {
    const start: JointPose = {
      head: pt(62, 112),
      neck: pt(72, 116),
      ribcage: pt(90, 120),
      shoulder: pt(84, 122),
      elbow: pt(74, 134),
      wrist: pt(66, 126),
      hip: pt(120, 126),
      knee: pt(152, 128),
      ankle: pt(186, 132),
      toe: pt(190, 142),
    };
    const end: JointPose = {
      ...start,
      ankle: pt(146, 94),
      toe: pt(140, 84),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildKneeMachineRig({
          mode: 'lying_curl',
          ankle: pose.ankle,
        });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-lcurl',
            pt(s.ankle.x, s.ankle.y - 10),
            pt(e.ankle.x + 8, e.ankle.y - 6),
            pt(184, 96),
          ),
        };
      },
    };
  }

  if (params.variant === 'seated_curl') {
    const start: JointPose = {
      head: pt(98, 72),
      neck: pt(98, 84),
      ribcage: pt(98, 108),
      shoulder: pt(98, 96),
      elbow: pt(110, 116),
      wrist: pt(126, 126),
      hip: pt(100, 132),
      knee: pt(132, 134),
      ankle: pt(168, 134),
      toe: pt(174, 124),
    };
    const end: JointPose = {
      ...start,
      ankle: pt(132, 174),
      toe: pt(142, 178),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildKneeMachineRig({
          mode: 'seated_curl',
          ankle: pose.ankle,
        });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-scurl',
            pt(s.ankle.x + 8, s.ankle.y + 6),
            pt(e.ankle.x + 8, e.ankle.y + 6),
            pt(174, 168),
          ),
        };
      },
    };
  }

  // Default: Leg Extension
  const start: JointPose = {
    head: pt(98, 72),
    neck: pt(98, 84),
    ribcage: pt(98, 108),
    shoulder: pt(98, 96),
    elbow: pt(110, 116),
    wrist: pt(124, 130),
    hip: pt(100, 132),
    knee: pt(132, 134),
    ankle: pt(134, 174),
    toe: pt(146, 178),
  };
  const end: JointPose = {
    ...start,
    ankle: pt(172, 134),
    toe: pt(178, 124),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => {
      const rig = buildKneeMachineRig({
        mode: 'extension',
        ankle: pose.ankle,
      });
      return {
        back: rig.back,
        front: rig.front,
        trajectory: buildTrajectoryArrow(
          'traj-legext',
          pt(s.ankle.x + 8, s.ankle.y + 6),
          pt(e.ankle.x + 8, e.ankle.y + 6),
          pt(174, 168),
        ),
      };
    },
  };
}

function buildHipAbductionAdduction(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  const isAdduction = params.variant === 'adduction';
  if (params.implement === 'cable') {
    const start: JointPose = {
      head: pt(120, 56),
      neck: pt(120, 68),
      ribcage: pt(120, 94),
      shoulder: pt(132, 84),
      farShoulder: pt(108, 84),
      elbow: pt(138, 106),
      farElbow: pt(100, 106),
      wrist: pt(136, 124),
      farWrist: pt(96, 124),
      hip: pt(120, 126),
      farHip: pt(112, 126),
      knee: pt(isAdduction ? 152 : 124, 156),
      farKnee: pt(110, 156),
      ankle: pt(isAdduction ? 168 : 126, isAdduction ? 174 : 186),
      farAnkle: pt(108, 186),
      toe: pt(isAdduction ? 176 : 132, isAdduction ? 178 : 189),
      farToe: pt(104, 189),
    };
    const end: JointPose = {
      ...start,
      knee: pt(isAdduction ? 114 : 154, 154),
      ankle: pt(isAdduction ? 104 : 170, isAdduction ? 182 : 172),
      toe: pt(isAdduction ? 100 : 178, isAdduction ? 186 : 176),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const cable = buildCableTowerRig({
          towerX: 54,
          origin: 'low',
          attachTarget: pose.ankle,
        });
        return {
          back: cable.back,
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-cable-abd',
            pt(s.ankle.x, s.ankle.y - 10),
            pt(e.ankle.x, e.ankle.y - 10),
          ),
        };
      },
    };
  }

  // Seated hip abductor / adductor machine
  const start: JointPose = {
    head: pt(120, 64),
    neck: pt(120, 76),
    ribcage: pt(120, 100),
    shoulder: pt(134, 90),
    farShoulder: pt(106, 90),
    elbow: pt(138, 112),
    farElbow: pt(102, 112),
    wrist: pt(140, 128),
    farWrist: pt(100, 128),
    hip: pt(124, 130),
    farHip: pt(116, 130),
    knee: pt(isAdduction ? 156 : 128, 146),
    farKnee: pt(isAdduction ? 84 : 112, 146),
    ankle: pt(isAdduction ? 156 : 128, 184),
    farAnkle: pt(isAdduction ? 84 : 112, 184),
    toe: pt(isAdduction ? 162 : 132, 188),
    farToe: pt(isAdduction ? 78 : 108, 188),
  };
  const end: JointPose = {
    ...start,
    knee: pt(isAdduction ? 128 : 158, 146),
    farKnee: pt(isAdduction ? 112 : 82, 146),
    ankle: pt(isAdduction ? 128 : 158, 184),
    farAnkle: pt(isAdduction ? 112 : 82, 184),
    toe: pt(isAdduction ? 132 : 164, 188),
    farToe: pt(isAdduction ? 108 : 76, 188),
  };

  return {
    start,
    end,
    buildEquipment: (pose, s, e) => {
      const rig = buildAbductorAdductorRig(pose.knee);
      return {
        back: rig.back,
        front: rig.front,
        trajectory: [
          ...buildTrajectoryArrow(
            'traj-abd-r',
            pt(s.knee.x, s.knee.y - 12),
            pt(e.knee.x, e.knee.y - 12),
          ),
          ...buildTrajectoryArrow(
            'traj-abd-l',
            pt(s.farKnee?.x ?? 112, (s.farKnee?.y ?? 146) - 12),
            pt(e.farKnee?.x ?? 82, (e.farKnee?.y ?? 146) - 12),
          ),
        ],
      };
    },
  };
}

function buildAnkleCalfTibialis(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'tibialis') {
    const start: JointPose = {
      head: pt(98, 56),
      neck: pt(98, 68),
      ribcage: pt(100, 94),
      shoulder: pt(100, 82),
      elbow: pt(100, 108),
      wrist: pt(102, 130),
      hip: pt(102, 126),
      knee: pt(116, 156),
      ankle: pt(124, 184),
      toe: pt(140, 188),
    };
    const end: JointPose = {
      ...start,
      toe: pt(138, 174),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildCalfRaiseRig({ mode: 'tibialis', shoulder: pose.shoulder });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-tib',
            pt(s.toe.x + 8, s.toe.y),
            pt(e.toe.x + 8, e.toe.y - 4),
          ),
        };
      },
    };
  }

  if (params.stance === 'seated' || params.variant === 'seated') {
    const start: JointPose = {
      head: pt(92, 72),
      neck: pt(90, 84),
      ribcage: pt(92, 108),
      shoulder: pt(92, 96),
      elbow: pt(104, 118),
      wrist: pt(122, 126),
      hip: pt(92, 136),
      knee: pt(128, 140),
      ankle: pt(124, 186),
      toe: pt(138, 182),
    };
    const end: JointPose = {
      ...start,
      knee: pt(128, 128),
      ankle: pt(124, 172),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildCalfRaiseRig({ mode: 'seated', knee: pose.knee });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-scalf',
            pt(s.knee.x + 16, s.knee.y),
            pt(e.knee.x + 16, e.knee.y),
          ),
        };
      },
    };
  }

  // Standing calf raise
  const start: JointPose = {
    head: pt(118, 52),
    neck: pt(116, 64),
    ribcage: pt(116, 90),
    shoulder: pt(116, 78),
    elbow: pt(116, 104),
    wrist: pt(118, 126),
    hip: pt(116, 122),
    knee: pt(118, 152),
    ankle: pt(116, 186),
    toe: pt(128, 182),
  };
  const end: JointPose = {
    ...start,
    head: pt(118, 38),
    neck: pt(116, 50),
    ribcage: pt(116, 76),
    shoulder: pt(116, 64),
    elbow: pt(116, 90),
    wrist: pt(118, 112),
    hip: pt(116, 108),
    knee: pt(118, 138),
    ankle: pt(116, 170),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => {
      const rig = buildCalfRaiseRig({ mode: 'standing', shoulder: pose.shoulder });
      return {
        back: rig.back,
        front: rig.front,
        trajectory: buildTrajectoryArrow(
          'traj-calf',
          pt(s.ankle.x - 16, s.ankle.y),
          pt(e.ankle.x - 16, e.ankle.y),
        ),
      };
    },
  };
}

function buildSpinalFlexionCore(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.implement === 'cable') {
    const start: JointPose = {
      head: pt(108, 72),
      neck: pt(106, 84),
      ribcage: pt(106, 110),
      shoulder: pt(108, 98),
      elbow: pt(124, 92),
      wrist: pt(126, 76),
      hip: pt(98, 142),
      knee: pt(114, 184),
      ankle: pt(82, 186),
      toe: pt(76, 190),
    };
    const end: JointPose = {
      ...start,
      head: pt(134, 116),
      neck: pt(128, 120),
      ribcage: pt(118, 132),
      shoulder: pt(124, 124),
      elbow: pt(130, 140),
      wrist: pt(136, 116),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const cable = buildCableTowerRig({
          towerX: 184,
          origin: 'high',
          attachTarget: pose.wrist,
          attachment: 'rope',
        });
        return {
          back: [...buildFloorMatRig(68, 146), ...cable.back],
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-cable-crunch',
            pt(s.head.x + 14, s.head.y),
            pt(e.head.x + 14, e.head.y),
            pt(142, 86),
          ),
        };
      },
    };
  }

  if (params.implement === 'machine') {
    const start: JointPose = {
      head: pt(106, 68),
      neck: pt(106, 80),
      ribcage: pt(106, 106),
      shoulder: pt(108, 94),
      elbow: pt(120, 104),
      wrist: pt(124, 86),
      hip: pt(106, 138),
      knee: pt(140, 142),
      ankle: pt(142, 186),
      toe: pt(154, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(130, 88),
      neck: pt(126, 98),
      ribcage: pt(120, 116),
      shoulder: pt(122, 106),
      elbow: pt(130, 120),
      wrist: pt(134, 104),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildSeatedMachineRig({
          variant: 'ab_crunch',
          wrist: pose.wrist,
        });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-mach-crunch',
            pt(s.head.x + 14, s.head.y - 6),
            pt(e.head.x + 14, e.head.y - 6),
          ),
        };
      },
    };
  }

  // Supine floor crunch / sit-up
  const start: JointPose = {
    head: pt(52, 174),
    neck: pt(62, 176),
    ribcage: pt(80, 178),
    shoulder: pt(74, 174),
    elbow: pt(68, 158),
    wrist: pt(60, 168),
    hip: pt(110, 180),
    knee: pt(142, 150),
    ankle: pt(164, 184),
    toe: pt(176, 186),
  };
  const end: JointPose = {
    ...start,
    head: pt(104, 124),
    neck: pt(102, 134),
    ribcage: pt(104, 154),
    shoulder: pt(106, 146),
    elbow: pt(124, 138),
    wrist: pt(114, 124),
  };
  return {
    start,
    end,
    buildEquipment: (_p, s, e) => ({
      back: buildFloorMatRig(42, 188),
      front: [],
      trajectory: buildTrajectoryArrow(
        'traj-crunch',
        pt(s.head.x, s.head.y - 14),
        pt(e.head.x - 10, e.head.y - 10),
        pt(64, 124),
      ),
    }),
  };
}

function buildLegRaiseCore(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.stance === 'supine' || params.variant === 'lying') {
    const start: JointPose = {
      head: pt(52, 174),
      neck: pt(62, 178),
      ribcage: pt(82, 180),
      shoulder: pt(76, 180),
      elbow: pt(92, 184),
      wrist: pt(110, 186),
      hip: pt(116, 182),
      knee: pt(150, 182),
      ankle: pt(184, 180),
      toe: pt(188, 170),
    };
    const end: JointPose = {
      ...start,
      knee: pt(120, 144),
      ankle: pt(122, 108),
      toe: pt(132, 104),
    };
    return {
      start,
      end,
      buildEquipment: (_p, s, e) => ({
        back: buildFloorMatRig(42, 194),
        front: [],
        trajectory: buildTrajectoryArrow(
          'traj-lying-legraise',
          pt(s.ankle.x, s.ankle.y - 12),
          pt(e.ankle.x + 12, e.ankle.y),
          pt(180, 126),
        ),
      }),
    };
  }

  // Hanging leg / knee raise
  const kneeRaise = params.variant === 'knee_raise';
  const start: JointPose = {
    head: pt(114, 62),
    neck: pt(114, 72),
    ribcage: pt(114, 94),
    shoulder: pt(114, 80),
    elbow: pt(114, 54),
    wrist: pt(114, 26),
    hip: pt(114, 124),
    knee: pt(116, 154),
    ankle: pt(112, 184),
    toe: pt(122, 188),
  };
  const end: JointPose = {
    ...start,
    hip: pt(114, 122),
    knee: pt(146, 114),
    ankle: kneeRaise ? pt(140, 146) : pt(178, 106),
    toe: kneeRaise ? pt(148, 152) : pt(184, 96),
  };
  return {
    start,
    end,
    buildEquipment: (_p, s, e) => {
      const rig = buildPullupFrameRig(pt(114, 26));
      return {
        back: rig.back,
        front: rig.front,
        trajectory: buildTrajectoryArrow(
          'traj-hang-legraise',
          pt(s.ankle.x + 12, s.ankle.y - 8),
          pt(e.ankle.x + 8, e.ankle.y + 8),
          pt(162, 168),
        ),
      };
    },
  };
}

function buildAntiExtensionCore(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'ab_wheel') {
    const start: JointPose = {
      head: pt(118, 106),
      neck: pt(112, 114),
      ribcage: pt(102, 130),
      shoulder: pt(108, 124),
      elbow: pt(116, 152),
      wrist: pt(124, 180),
      hip: pt(88, 148),
      knee: pt(80, 184),
      ankle: pt(52, 186),
      toe: pt(48, 190),
    };
    const end: JointPose = {
      ...start,
      head: pt(168, 152),
      neck: pt(160, 156),
      ribcage: pt(142, 162),
      shoulder: pt(150, 158),
      elbow: pt(168, 170),
      wrist: pt(186, 180),
      hip: pt(112, 168),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => ({
        back: buildFloorMatRig(42, 196),
        front: [
          {
            kind: 'circle',
            key: 'abwheel-wheel',
            cx: pose.wrist.x,
            cy: pose.wrist.y + 2,
            r: 8,
            fill: '#1c1c1e',
            stroke: '#0a84ff',
            strokeWidth: 2,
          },
        ],
        trajectory: buildTrajectoryArrow(
          'traj-abwheel',
          pt(s.wrist.x + 8, s.wrist.y - 16),
          pt(e.wrist.x, e.wrist.y - 16),
        ),
      }),
    };
  }

  // Plank / Hollow hold
  const start: JointPose = {
    head: pt(178, 144),
    neck: pt(168, 146),
    ribcage: pt(150, 148),
    shoulder: pt(158, 148),
    elbow: pt(160, 182),
    wrist: pt(178, 184),
    hip: pt(116, 156),
    knee: pt(86, 168),
    ankle: pt(58, 182),
    toe: pt(60, 188),
  };
  const end: JointPose = {
    ...start,
    ribcage: pt(150, 144),
    hip: pt(116, 150),
  };
  return {
    start,
    end,
    buildEquipment: (_p, s, e) => ({
      back: buildFloorMatRig(42, 194),
      front: [],
      trajectory: buildTrajectoryArrow(
        'traj-plank',
        pt(s.hip.x, s.hip.y - 14),
        pt(e.hip.x, e.hip.y - 18),
      ),
    }),
  };
}

function buildRotationAntiRotation(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'woodchopper') {
    const start: JointPose = {
      head: pt(124, 58),
      neck: pt(122, 70),
      ribcage: pt(120, 96),
      shoulder: pt(124, 84),
      elbow: pt(146, 78),
      wrist: pt(164, 64),
      hip: pt(116, 128),
      knee: pt(126, 156),
      ankle: pt(122, 186),
      toe: pt(134, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(114, 64),
      ribcage: pt(112, 102),
      shoulder: pt(110, 92),
      elbow: pt(100, 118),
      wrist: pt(86, 138),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const cable = buildCableTowerRig({
          towerX: 190,
          origin: 'high',
          attachTarget: pose.wrist,
          attachment: 'handle',
        });
        return {
          back: cable.back,
          front: cable.front,
          trajectory: buildTrajectoryArrow(
            'traj-woodchop',
            pt(s.wrist.x - 10, s.wrist.y + 8),
            pt(e.wrist.x - 10, e.wrist.y),
          ),
        };
      },
    };
  }

  if (params.variant === 'russian_twist') {
    const start: JointPose = {
      head: pt(92, 110),
      neck: pt(96, 120),
      ribcage: pt(104, 142),
      shoulder: pt(104, 132),
      elbow: pt(122, 146),
      wrist: pt(136, 154),
      hip: pt(118, 172),
      knee: pt(144, 146),
      ankle: pt(166, 166),
      toe: pt(174, 156),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(96, 148),
      wrist: pt(92, 154),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => ({
        back: buildFloorMatRig(68, 186),
        front: buildDumbbellRig(pose.wrist, 'rtwist-db', 0),
        trajectory: buildTrajectoryArrow(
          'traj-rtwist',
          pt(s.wrist.x, s.wrist.y - 12),
          pt(e.wrist.x, e.wrist.y - 12),
          pt(114, 126),
        ),
      }),
    };
  }

  // Pallof press
  const start: JointPose = {
    head: pt(118, 56),
    neck: pt(116, 68),
    ribcage: pt(116, 94),
    shoulder: pt(116, 84),
    elbow: pt(108, 108),
    wrist: pt(126, 104),
    hip: pt(114, 126),
    knee: pt(122, 156),
    ankle: pt(116, 186),
    toe: pt(128, 188),
  };
  const end: JointPose = {
    ...start,
    elbow: pt(138, 104),
    wrist: pt(162, 104),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => {
      const cable = buildCableTowerRig({
        towerX: 54,
        origin: 'mid',
        attachTarget: pose.wrist,
        attachment: 'handle',
      });
      return {
        back: cable.back,
        front: cable.front,
        trajectory: buildTrajectoryArrow(
          'traj-pallof',
          pt(s.wrist.x, s.wrist.y - 14),
          pt(e.wrist.x, e.wrist.y - 14),
        ),
      };
    },
  };
}

function buildCardioLocomotion(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'stairs') {
    const start: JointPose = {
      head: pt(122, 46),
      neck: pt(120, 58),
      ribcage: pt(118, 84),
      shoulder: pt(120, 72),
      elbow: pt(134, 92),
      wrist: pt(148, 96),
      hip: pt(114, 116),
      knee: pt(138, 134),
      ankle: pt(142, 154),
      toe: pt(154, 154),
      farHip: pt(112, 116),
      farKnee: pt(114, 152),
      farAnkle: pt(108, 174),
      farToe: pt(120, 174),
    };
    const end: JointPose = {
      ...start,
      head: pt(134, 34),
      neck: pt(132, 46),
      ribcage: pt(130, 72),
      shoulder: pt(132, 60),
      elbow: pt(144, 80),
      wrist: pt(158, 88),
      hip: pt(126, 102),
      knee: pt(142, 124),
      ankle: pt(142, 152),
      farHip: pt(124, 102),
      farKnee: pt(146, 118),
      farAnkle: pt(156, 132),
      farToe: pt(166, 132),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildErgStationRig({ mode: 'stairs', wrist: pose.wrist });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-stairs',
            pt(s.head.x - 16, s.head.y),
            pt(e.head.x - 16, e.head.y),
          ),
        };
      },
    };
  }

  if (params.variant === 'sled') {
    const start: JointPose = {
      head: pt(130, 78),
      neck: pt(122, 86),
      ribcage: pt(106, 104),
      shoulder: pt(110, 96),
      elbow: pt(126, 102),
      wrist: pt(142, 106),
      hip: pt(88, 128),
      knee: pt(114, 154),
      ankle: pt(112, 186),
      toe: pt(124, 188),
      farHip: pt(84, 128),
      farKnee: pt(78, 158),
      farAnkle: pt(64, 186),
      farToe: pt(76, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(138, 76),
      neck: pt(130, 84),
      ribcage: pt(114, 102),
      shoulder: pt(118, 94),
      elbow: pt(132, 100),
      wrist: pt(142, 106),
      hip: pt(96, 126),
      knee: pt(88, 158),
      ankle: pt(74, 186),
      toe: pt(86, 188),
      farKnee: pt(122, 154),
      farAnkle: pt(120, 186),
      farToe: pt(132, 188),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildErgStationRig({ mode: 'sled', wrist: pose.wrist });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-sled',
            pt(154, 140),
            pt(188, 140),
          ),
        };
      },
    };
  }

  if (params.variant === 'ropes' || params.variant === 'battle_ropes') {
    const start: JointPose = {
      head: pt(104, 62),
      neck: pt(100, 74),
      ribcage: pt(96, 98),
      shoulder: pt(98, 88),
      elbow: pt(112, 110),
      wrist: pt(132, 118),
      hip: pt(86, 130),
      knee: pt(104, 158),
      ankle: pt(96, 186),
      toe: pt(108, 188),
    };
    const end: JointPose = {
      ...start,
      elbow: pt(114, 96),
      wrist: pt(134, 86),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildErgStationRig({ mode: 'ropes', wrist: pose.wrist });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-ropes',
            pt(s.wrist.x - 10, s.wrist.y),
            pt(e.wrist.x - 10, e.wrist.y),
          ),
        };
      },
    };
  }

  // Treadmill locomotion
  const incline = (params.benchAngleDeg ?? 0) > 0;
  const start: JointPose = {
    head: pt(122, 48),
    neck: pt(118, 60),
    ribcage: pt(114, 84),
    shoulder: pt(116, 74),
    elbow: pt(104, 96),
    wrist: pt(124, 100),
    farShoulder: pt(112, 74),
    farElbow: pt(124, 92),
    farWrist: pt(138, 86),
    hip: pt(110, 116),
    knee: pt(132, 142),
    ankle: pt(138, 174),
    toe: pt(150, 174),
    farHip: pt(108, 116),
    farKnee: pt(96, 148),
    farAnkle: pt(76, 172),
    farToe: pt(82, 180),
  };
  const end: JointPose = {
    ...start,
    elbow: pt(126, 92),
    wrist: pt(140, 84),
    farElbow: pt(102, 96),
    farWrist: pt(120, 102),
    knee: pt(98, 148),
    ankle: pt(80, 172),
    toe: pt(86, 180),
    farKnee: pt(134, 140),
    farAnkle: pt(140, 174),
    farToe: pt(152, 174),
  };
  return {
    start,
    end,
    buildEquipment: (_p, s, e) => ({
      back: buildTreadmillRig(incline),
      front: [],
      trajectory: buildTrajectoryArrow(
        'traj-treadmill',
        pt(s.ankle.x, s.ankle.y - 10),
        pt(e.ankle.x, e.ankle.y - 10),
        pt(108, 152),
      ),
    }),
  };
}

function buildCardioErgStation(
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  if (params.variant === 'bike' || params.variant === 'air_bike') {
    const start: JointPose = {
      head: pt(114, 56),
      neck: pt(110, 68),
      ribcage: pt(104, 92),
      shoulder: pt(108, 82),
      elbow: pt(126, 94),
      wrist: pt(144, 102),
      hip: pt(92, 118),
      knee: pt(126, 134),
      ankle: pt(134, 156),
      toe: pt(144, 156),
      farHip: pt(90, 118),
      farKnee: pt(104, 148),
      farAnkle: pt(106, 172),
      farToe: pt(116, 172),
    };
    const end: JointPose = {
      ...start,
      knee: pt(106, 148),
      ankle: pt(106, 174),
      toe: pt(118, 174),
      farKnee: pt(128, 134),
      farAnkle: pt(134, 156),
      farToe: pt(144, 156),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildCycleBikeRig(pose.ankle, pose.wrist);
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-bike',
            pt(s.ankle.x + 8, s.ankle.y),
            pt(e.ankle.x + 8, e.ankle.y + 6),
            pt(136, 176),
          ),
        };
      },
    };
  }

  if (params.variant === 'skierg') {
    const start: JointPose = {
      head: pt(124, 58),
      neck: pt(122, 68),
      ribcage: pt(120, 94),
      shoulder: pt(122, 82),
      elbow: pt(142, 64),
      wrist: pt(160, 48),
      hip: pt(114, 126),
      knee: pt(120, 156),
      ankle: pt(116, 186),
      toe: pt(128, 188),
    };
    const end: JointPose = {
      ...start,
      head: pt(138, 86),
      neck: pt(132, 94),
      ribcage: pt(116, 110),
      shoulder: pt(120, 104),
      elbow: pt(106, 122),
      wrist: pt(112, 138),
      hip: pt(94, 132),
      knee: pt(122, 156),
    };
    return {
      start,
      end,
      buildEquipment: (pose, s, e) => {
        const rig = buildErgStationRig({ mode: 'skierg', wrist: pose.wrist });
        return {
          back: rig.back,
          front: rig.front,
          trajectory: buildTrajectoryArrow(
            'traj-skierg',
            pt(s.wrist.x - 10, s.wrist.y + 8),
            pt(e.wrist.x - 10, e.wrist.y),
          ),
        };
      },
    };
  }

  // Default: Rowing Ergometer
  const start: JointPose = {
    head: pt(126, 98),
    neck: pt(122, 108),
    ribcage: pt(120, 130),
    shoulder: pt(122, 120),
    elbow: pt(138, 128),
    wrist: pt(154, 134),
    hip: pt(116, 156),
    knee: pt(136, 134),
    ankle: pt(154, 162),
    toe: pt(162, 154),
  };
  const end: JointPose = {
    ...start,
    head: pt(72, 94),
    neck: pt(76, 104),
    ribcage: pt(82, 128),
    shoulder: pt(82, 118),
    elbow: pt(68, 132),
    wrist: pt(98, 130),
    hip: pt(88, 156),
    knee: pt(122, 154),
  };
  return {
    start,
    end,
    buildEquipment: (pose, s, e) => {
      const rig = buildErgStationRig({
        mode: 'rower',
        wrist: pose.wrist,
        seat: pose.hip,
      });
      return {
        back: rig.back,
        front: rig.front,
        trajectory: buildTrajectoryArrow(
          'traj-rower',
          pt(s.wrist.x, s.wrist.y - 16),
          pt(e.wrist.x, e.wrist.y - 16),
        ),
      };
    },
  };
}

function getBlueprint(
  archetype: MovementArchetypeId,
  params: ArchetypeVariantParams,
): ArchetypeBlueprint {
  switch (archetype) {
    case 'horizontal_press':
      return buildHorizontalPress(params);
    case 'push_up':
      return buildPushUp(params);
    case 'chest_fly':
      return buildChestFly(params);
    case 'dip_pattern':
      return buildDipPattern(params);
    case 'pullover':
      return buildPullover(params);
    case 'vertical_press':
      return buildVerticalPress(params);
    case 'shoulder_raise_upright':
      return buildShoulderRaiseUpright(params);
    case 'tricep_pushdown_kickback':
      return buildTricepPushdownKickback(params);
    case 'tricep_overhead_skull':
      return buildTricepOverheadSkull(params);
    case 'vertical_pull':
      return buildVerticalPull(params);
    case 'horizontal_row':
      return buildHorizontalRow(params);
    case 'rear_delt_isolation':
      return buildRearDeltIsolation(params);
    case 'shrug_and_carry':
      return buildShrugAndCarry(params);
    case 'back_extension_hinge':
      return buildBackExtensionHinge(params);
    case 'elbow_curl':
      return buildElbowCurl(params);
    case 'wrist_isolation':
      return buildWristIsolation();
    case 'squat_pattern':
      return buildSquatPattern(params);
    case 'leg_press_sled':
      return buildLegPressSled();
    case 'lunge_split_step':
      return buildLungeSplitStep(params);
    case 'floor_hip_hinge':
      return buildFloorHipHinge(params);
    case 'hip_thrust_kickback':
      return buildHipThrustKickback(params);
    case 'knee_isolation':
      return buildKneeIsolation(params);
    case 'hip_abduction_adduction':
      return buildHipAbductionAdduction(params);
    case 'ankle_calf_tibialis':
      return buildAnkleCalfTibialis(params);
    case 'spinal_flexion_core':
      return buildSpinalFlexionCore(params);
    case 'leg_raise_core':
      return buildLegRaiseCore(params);
    case 'anti_extension_core':
      return buildAntiExtensionCore(params);
    case 'rotation_anti_rotation':
      return buildRotationAntiRotation(params);
    case 'cardio_locomotion':
      return buildCardioLocomotion(params);
    case 'cardio_erg_station':
      return buildCardioErgStation(params);
  }
}

export function buildExerciseScene(
  input: BuildExerciseSceneInput,
): ExerciseSvgScene {
  const clampedPhase = clamp01(input.phase);
  const phaseLabel: ExerciseSvgScene['phaseLabel'] =
    clampedPhase < 0.25
      ? 'Setup'
      : clampedPhase > 0.75
        ? 'Peak'
        : 'Transition';

  const params = input.params ?? {};
  const blueprint = getBlueprint(input.archetype, params);
  const pose = interpolatePose(blueprint.start, blueprint.end, clampedPhase);
  const equipment = blueprint.buildEquipment(
    pose,
    blueprint.start,
    blueprint.end,
    params,
  );

  return {
    viewBox: FORM_STAGE_VIEW_BOX,
    phaseLabel,
    gridLines: buildStageGridLines(),
    equipmentBack: equipment.back,
    bodyPaths: renderVolumetricMannequin(pose),
    muscleGlowPaths: renderBodyMuscleGlows(
      pose,
      clampedPhase,
      input.primaryZones,
      input.secondaryZones,
    ),
    equipmentFront: equipment.front,
    trajectoryPaths: equipment.trajectory,
  };
}
