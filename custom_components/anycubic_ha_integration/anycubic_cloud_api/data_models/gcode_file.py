from __future__ import annotations

from collections import UserDict
from typing import Any

from aiofiles import open as aio_file_open

from ..exceptions.error_strings import ErrorsGcodeParsing
from ..exceptions.exceptions import AnycubicGcodeParsingError
from ..helpers.helpers import (
    GCODE_STRING_FIRST_ATTR_LINE,
    REX_GCODE_DATA_KEY_VALUE,
    gcode_key_value_pair_to_dict,
)


class AnycubicGcodeFile(UserDict[str, Any]):
    __slots__ = (
        "_material_list",
    )

    def __init__(
        self,
        *args: Any,
        **kwargs: Any,
    ) -> None:
        super().__init__(*args, **kwargs)
        self._material_list: list[dict[str, Any]] | None = None

        try:
            self.material_list
        except AnycubicGcodeParsingError:
            pass

    @classmethod
    async def async_read_from_file(
        cls,
        full_file_path: str | None = None,
        file_bytes: bytes | None = None,
    ) -> AnycubicGcodeFile:
        data_found = False
        file_lines = list()
        slicer_data = dict()

        if full_file_path is not None:
            try:
                async with aio_file_open(full_file_path, mode='r') as f:
                    file_lines = await f.readlines()
            except Exception as error:
                raise AnycubicGcodeParsingError(ErrorsGcodeParsing.read_fail.format(error))
        elif file_bytes is not None:
            try:
                file_lines = file_bytes.decode('utf-8').split('\n')
            except Exception as error:
                raise AnycubicGcodeParsingError(ErrorsGcodeParsing.byte_decode_fail.format(error))
        else:
            raise AnycubicGcodeParsingError(ErrorsGcodeParsing.invalid_path_and_bytes)

        for line in file_lines:
            if not data_found and line.startswith(GCODE_STRING_FIRST_ATTR_LINE):
                data_found = True
            if not data_found:
                continue
            try:
                slicer_data.update(gcode_key_value_pair_to_dict(REX_GCODE_DATA_KEY_VALUE, line))
            except Exception as error:
                raise AnycubicGcodeParsingError(ErrorsGcodeParsing.parse_meta_fail.format(error))

        return cls(slicer_data)

    @property
    def material_list(self) -> list[dict[str, Any]]:
        if self._material_list is not None:
            return self._material_list

        # Slicer Next writes single-material totals as numbers, not CSV lists.
        def quantities(key: str) -> list[Any]:
            value = self.data.get(key)
            if isinstance(value, (int, float)) and not isinstance(value, bool):
                return [value]
            return value if isinstance(value, list) else []

        filament_used_g = quantities('filament_used_g')
        filament_used_mm = quantities('filament_used_mm')
        filament_used_cm3 = quantities('filament_used_cm3')
        ams_data = self.data.get('paint_info')

        if not isinstance(ams_data, list) or not ams_data:
            raise AnycubicGcodeParsingError(ErrorsGcodeParsing.empty_paint_info)

        if not filament_used_g:
            raise AnycubicGcodeParsingError(ErrorsGcodeParsing.empty_used_filament)

        if len(filament_used_g) < len(ams_data) or any(
            not isinstance(paint, dict)
            or not isinstance(paint.get('paint_index'), int)
            or isinstance(paint['paint_index'], bool)
            or not 0 <= paint['paint_index'] < len(filament_used_g)
            for paint in ams_data
        ):
            raise AnycubicGcodeParsingError(ErrorsGcodeParsing.invalid_used_filament)

        required = 1 + max(paint['paint_index'] for paint in ams_data)
        if len(filament_used_mm) < required:
            filament_used_mm = [None] * required
        if len(filament_used_cm3) < required:
            filament_used_cm3 = [None] * required

        self._material_list = list([
            {
                **paint_info,
                'filament_used': filament_used_g[paint_info['paint_index']],
                'filament_used_mm': filament_used_mm[paint_info['paint_index']],
                'filament_used_cm3': filament_used_cm3[paint_info['paint_index']],
            } for paint_info in ams_data
        ])

        self.data['material_list'] = self._material_list

        return self._material_list
