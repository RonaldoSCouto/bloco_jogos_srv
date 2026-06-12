
-- 1 . Function
-- DROP FUNCTION public.lastupdt_usuario();

CREATE OR REPLACE FUNCTION public.lastupdt_partida()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
    UPDATE public.lastupdate
    SET partida = NEW.atualizado
    WHERE  userid = NEW.userid;
    RETURN NEW;
END;
$function$
;

-- 2 . trigger
create trigger trg_lastupdt_partida after
insert or update
    on
    public.partida for each row execute function lastupdt_partida()