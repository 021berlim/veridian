import React from "react"
import { Composition } from "remotion"

import {
  COMPOSITION_ID as FernandaId,
  DURATION_IN_FRAMES as FernandaDur,
  ProjectVideo as FernandaVideo,
} from "./projects/fernanda-talavera/Composition"
import {
  COMPOSITION_ID as ChaveId,
  DURATION_IN_FRAMES as ChaveDur,
  ProjectVideo as ChaveVideo,
} from "./projects/chave-crm/Composition"
import {
  COMPOSITION_ID as MaricaId,
  DURATION_IN_FRAMES as MaricaDur,
  ProjectVideo as MaricaVideo,
} from "./projects/maricafc-ecommerce/Composition"
import {
  COMPOSITION_ID as BackstageId,
  DURATION_IN_FRAMES as BackstageDur,
  ProjectVideo as BackstageVideo,
} from "./projects/backstage-site/Composition"
import {
  COMPOSITION_ID as EPpgfilId,
  DURATION_IN_FRAMES as EPpgfilDur,
  ProjectVideo as EPpgfilVideo,
} from "./projects/e-ppgfil/Composition"
import {
  COMPOSITION_ID as SrIfchId,
  DURATION_IN_FRAMES as SrIfchDur,
  ProjectVideo as SrIfchVideo,
} from "./projects/sr-ifch/Composition"
import {
  COMPOSITION_ID as CortanaId,
  DURATION_IN_FRAMES as CortanaDur,
  ProjectVideo as CortanaVideo,
} from "./projects/cortana/Composition"
import {
  COMPOSITION_ID as ErpId,
  DURATION_IN_FRAMES as ErpDur,
  ProjectVideo as ErpVideo,
} from "./projects/erp-multiusuario/Composition"
import {
  COMPOSITION_ID as PoupaByteId,
  DURATION_IN_FRAMES as PoupaByteDur,
  ProjectVideo as PoupaByteVideo,
} from "./projects/poupabyte/Composition"

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={FernandaId}
        component={FernandaVideo}
        durationInFrames={FernandaDur}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id={ChaveId}
        component={ChaveVideo}
        durationInFrames={ChaveDur}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id={MaricaId}
        component={MaricaVideo}
        durationInFrames={MaricaDur}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id={BackstageId}
        component={BackstageVideo}
        durationInFrames={BackstageDur}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id={EPpgfilId}
        component={EPpgfilVideo}
        durationInFrames={EPpgfilDur}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id={SrIfchId}
        component={SrIfchVideo}
        durationInFrames={SrIfchDur}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id={CortanaId}
        component={CortanaVideo}
        durationInFrames={CortanaDur}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id={ErpId}
        component={ErpVideo}
        durationInFrames={ErpDur}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id={PoupaByteId}
        component={PoupaByteVideo}
        durationInFrames={PoupaByteDur}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  )
}
